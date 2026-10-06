param(
  [string]$FtpHost = "cpanel.enoveta.com",
  [string]$RemoteDir = "mat77-backend"
)

$ErrorActionPreference = "Stop"
$backend = Split-Path $PSScriptRoot -Parent
Set-Location $backend

Write-Host ""
Write-Host "PowerShell will now:"
Write-Host "  1. Build and upload API files only"
Write-Host "  2. Fix database settings in the server .env"
Write-Host "  3. Ask Passenger to restart"
Write-Host "  4. Show the latest API error log"
Write-Host "Website and admin folders are not touched."
Write-Host ""

Write-Host "Building API..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Backend build failed" }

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
  if ([string]::IsNullOrWhiteSpace($clean)) {
    return "ftp://$FtpHost/"
  }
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

function Get-FtpText([string]$remotePath) {
  $request = New-FtpRequest $remotePath ([System.Net.WebRequestMethods+Ftp]::DownloadFile)
  $response = $request.GetResponse()
  $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
  $text = $reader.ReadToEnd()
  $reader.Close()
  $response.Close()
  return $text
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
      # Directory may already exist.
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

function Set-DotEnvValue([string]$text, [string]$key, [string]$value) {
  $pattern = "(?m)^(?:export\s+)?$([regex]::Escape($key))\s*=.*$"
  $line = "$key=$value"
  if ($text -match $pattern) {
    return [regex]::Replace($text, $pattern, $line)
  }
  return $text.TrimEnd() + "`n$line`n"
}

Write-Host "Checking FTP login..."
try {
  $homeNames = Get-FtpNames ""
  Write-Host "Login worked. Folders in the FTP home:"
  $homeNames | ForEach-Object { Write-Host "  $_" }
} catch {
  Write-Host "LOGIN FAILED. Use the username that worked last time: mattt"
  throw
}

$match = $homeNames | Where-Object { $_ -match "mat77-backend|matt77-backend" } | Select-Object -First 1
if ($match) {
  $RemoteDir = $match
}
Write-Host "Using API folder: $RemoteDir"

Write-Host "Uploading API files..."
Send-FtpTree "$backend\dist" "$RemoteDir/dist"
Send-FtpTree "$backend\sql" "$RemoteDir/sql"
Send-FtpFile "$backend\server.cjs" "$RemoteDir/server.cjs"
Send-FtpFile "$backend\migrate.cjs" "$RemoteDir/migrate.cjs"
Send-FtpFile "$backend\seed-content.cjs" "$RemoteDir/seed-content.cjs"
Send-FtpFile "$backend\app.js" "$RemoteDir/app.js"
Send-FtpFile "$backend\package.json" "$RemoteDir/package.json"
Send-FtpFile "$backend\package-lock.json" "$RemoteDir/package-lock.json"
if (Test-Path "$backend\assets") {
  Send-FtpTree "$backend\assets" "$RemoteDir/assets"
}

Write-Host "Leaving database settings in server .env unchanged."
try {
  $envText = Get-FtpText "$RemoteDir/.env"
  $localEnvPath = Join-Path $backend ".env"
  $localKey = ""
  $localModel = "gemini-3.5-flash-lite"
  if (Test-Path $localEnvPath) {
    $localEnv = Get-Content $localEnvPath -Raw
    $keyMatch = [regex]::Match($localEnv, "(?m)^GEMINI_API_KEY=(.*)$")
    if ($keyMatch.Success) { $localKey = $keyMatch.Groups[1].Value.Trim() }
    $modelMatch = [regex]::Match($localEnv, "(?m)^GEMINI_MODEL=(.*)$")
    if ($modelMatch.Success -and $modelMatch.Groups[1].Value.Trim()) {
      $localModel = $modelMatch.Groups[1].Value.Trim()
    }
  }
  $liveKeyMatch = [regex]::Match($envText, "(?m)^(?:export\s+)?GEMINI_API_KEY=(.*)$")
  $liveKey = if ($liveKeyMatch.Success) { $liveKeyMatch.Groups[1].Value.Trim() } else { "" }
  $liveModelMatch = [regex]::Match($envText, "(?m)^(?:export\s+)?GEMINI_MODEL=(.*)$")
  $liveModel = if ($liveModelMatch.Success) { $liveModelMatch.Groups[1].Value.Trim() } else { "" }
  $envChanged = $false
  if ($localKey -and -not $liveKey) {
    $envText = Set-DotEnvValue $envText "GEMINI_API_KEY" $localKey
    $envChanged = $true
    Write-Host "Added Gemini API key to live .env so Matt can answer on the website."
  }
  if ($localModel -and $liveModel -ne $localModel) {
    $envText = Set-DotEnvValue $envText "GEMINI_MODEL" $localModel
    $envChanged = $true
    Write-Host "Updated live Gemini model so Matt can answer."
  }
  if ($envChanged) {
    Send-FtpBytes ([System.Text.Encoding]::UTF8.GetBytes($envText)) "$RemoteDir/.env"
  } else {
    Write-Host "Live Gemini settings were left as they already are."
  }
} catch {
  Write-Host "Could not update live Gemini settings automatically. If Matt does not answer on the live site, add GEMINI_API_KEY in the Node.js app environment."
}
$envText = $null
$localKey = $null
$localEnv = $null

Write-Host "Asking the Node app to restart..."
Ensure-FtpDir "$RemoteDir/tmp"
$restartBody = [System.Text.Encoding]::UTF8.GetBytes((Get-Date).ToUniversalTime().ToString("o"))
Send-FtpBytes $restartBody "$RemoteDir/tmp/restart.txt"
Write-Host "uploaded $RemoteDir/tmp/restart.txt"

Start-Sleep -Seconds 4
Write-Host ""
Write-Host "Latest startup-error.log lines:"
try {
  $logText = Get-FtpText "$RemoteDir/startup-error.log"
  $lines = @($logText -split "`r?`n" | Where-Object { $_ })
  $lines | Select-Object -Last 12 | ForEach-Object { Write-Host $_ }
} catch {
  Write-Host "Could not read startup-error.log yet."
}

Write-Host ""
Write-Host "Open https://api.mattt77.com/health"
Write-Host "If it is still 500, also click Restart once in Setup Node.js App."
$pass = $null
$envText = $null
