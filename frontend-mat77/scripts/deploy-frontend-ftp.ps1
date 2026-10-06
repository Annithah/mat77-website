param(
  [string]$FtpHost = "cpanel.enoveta.com"
)

$ErrorActionPreference = "Stop"
$frontend = Split-Path $PSScriptRoot -Parent
Set-Location $frontend

Write-Host ""
Write-Host "This upload is frontend only."
Write-Host "  Website -> test.*.com folder"
Write-Host "  Admin   -> admin.*.com folder"
Write-Host "  API     -> not touched"
Write-Host ""

Write-Host "Building website + admin..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Frontend build failed" }

$User = if ($env:MAT77_FTP_USER) { $env:MAT77_FTP_USER } else { Read-Host "FTP / cPanel username (use mattt, the one that worked)" }
if ($env:MAT77_FTP_PASSWORD) {
  $pass = $env:MAT77_FTP_PASSWORD
} else {
  $secure = Read-Host "cPanel password (it will not show)" -AsSecureString
  $pass = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  )
}

function Get-FtpUri([string]$remotePath) {
  $clean = ($remotePath -replace "\\", "/").Trim("/")
  if ([string]::IsNullOrWhiteSpace($clean)) { return "ftp://$FtpHost/" }
  return "ftp://$FtpHost/$clean"
}

function New-FtpRequest([string]$remotePath, [string]$method) {
  $request = [System.Net.FtpWebRequest]::Create((Get-FtpUri $remotePath))
  $request.Method = $method
  $request.Credentials = New-Object System.Net.NetworkCredential($User, $pass)
  $request.UseBinary = $true
  $request.UsePassive = $true
  $request.KeepAlive = $false
  $request.EnableSsl = $false
  return $request
}

function Get-FtpNames([string]$remotePath) {
  $request = New-FtpRequest $remotePath ([System.Net.WebRequestMethods+Ftp]::ListDirectory)
  $response = $request.GetResponse()
  $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
  $text = $reader.ReadToEnd()
  $reader.Close()
  $response.Close()
  return @($text -split "`r?`n" | Where-Object { $_ })
}

function Send-FtpBytes([byte[]]$bytes, [string]$remotePath) {
  $request = New-FtpRequest $remotePath ([System.Net.WebRequestMethods+Ftp]::UploadFile)
  $request.ContentLength = $bytes.Length
  $stream = $request.GetRequestStream()
  $stream.Write($bytes, 0, $bytes.Length)
  $stream.Close()
  $response = $request.GetResponse()
  $response.Close()
}

function Ensure-FtpDir([string]$remotePath) {
  $parts = @(($remotePath -replace "\\", "/").Trim("/").Split("/") | Where-Object { $_ })
  $current = ""
  foreach ($part in $parts) {
    $current = if ($current) { "$current/$part" } else { $part }
    try {
      $request = New-FtpRequest $current ([System.Net.WebRequestMethods+Ftp]::MakeDirectory)
      $response = $request.GetResponse()
      $response.Close()
    } catch {
    }
  }
}

function Send-FtpFile([string]$localPath, [string]$remotePath) {
  Send-FtpBytes ([System.IO.File]::ReadAllBytes($localPath)) $remotePath
  Write-Host "uploaded $remotePath"
}

function Send-FtpTree([string]$localDir, [string]$remoteDir) {
  Ensure-FtpDir $remoteDir
  Get-ChildItem $localDir -File | ForEach-Object {
    Send-FtpFile $_.FullName "$remoteDir/$($_.Name)"
  }
  Get-ChildItem $localDir -Directory | ForEach-Object {
    Send-FtpTree $_.FullName "$remoteDir/$($_.Name)"
  }
}

Write-Host "Checking FTP login..."
$homeNames = Get-FtpNames ""
Write-Host "Folders in the FTP home:"
$homeNames | ForEach-Object { Write-Host "  $_" }

$targets = @($homeNames | Where-Object { $_ -match "^(test\.|admin\.)" -and $_ -notmatch "backend" })
if ($targets.Count -eq 0) {
  throw "Could not find test.* or admin.* website folders. The API folder was not used."
}

foreach ($target in $targets) {
  Write-Host "Uploading frontend to $target"
  Send-FtpTree "$frontend\dist" $target
}

Write-Host "Frontend upload finished. API folder was not changed."
Write-Host "Open the website URL, then admin.mattt77.com"
$pass = $null
