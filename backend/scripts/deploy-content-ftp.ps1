param(
  [string]$FtpHost = "cpanel.enoveta.com",
  [string]$RemoteDir = "mat77-backend"
)

$ErrorActionPreference = "Stop"
$backend = Split-Path $PSScriptRoot -Parent
Set-Location $backend

Write-Host "Building API so the live database can receive the full website copy..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Backend build failed" }

$User = if ($env:MAT77_FTP_USER) { $env:MAT77_FTP_USER } else { Read-Host "FTP / cPanel username (use mattt)" }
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

$homeNames = Get-FtpNames ""
$match = $homeNames | Where-Object { $_ -match "mat77-backend|matt77-backend" } | Select-Object -First 1
if ($match) { $RemoteDir = $match }
Write-Host "Using API folder: $RemoteDir"

Send-FtpTree "$backend\dist" "$RemoteDir/dist"
Send-FtpTree "$backend\sql" "$RemoteDir/sql"
Send-FtpFile "$backend\seed-content.cjs" "$RemoteDir/seed-content.cjs"
Send-FtpFile "$backend\migrate.cjs" "$RemoteDir/migrate.cjs"
Send-FtpFile "$backend\server.cjs" "$RemoteDir/server.cjs"

Ensure-FtpDir "$RemoteDir/tmp"
Send-FtpBytes ([System.Text.Encoding]::UTF8.GetBytes((Get-Date).ToUniversalTime().ToString("o"))) "$RemoteDir/tmp/restart.txt"
Write-Host "uploaded $RemoteDir/tmp/restart.txt"

Write-Host ""
Write-Host "Content files uploaded. The API will refresh the live copy on restart."
Write-Host "If https://api.mattt77.com/health still shows pages=6, click Restart in Setup Node.js App."
$pass = $null
