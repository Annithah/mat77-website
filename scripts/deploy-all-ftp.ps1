$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
if (-not (Test-Path (Join-Path $root "backend"))) {
  $root = $PSScriptRoot
}
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend-mat77"

Set-Location $backend
Write-Host "Building API..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Backend build failed" }

Set-Location $frontend
Write-Host "Building website + admin..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Frontend build failed" }

Write-Host ""
Write-Host "Uploading with yesterday's FTP method."
Write-Host "  Website -> test.* folder"
Write-Host "  Admin   -> admin.* folder"
Write-Host "  API     -> mat77-backend"
Write-Host "  .env    -> not touched"
Write-Host ""

if (-not $env:MAT77_FTP_USER) {
  $env:MAT77_FTP_USER = Read-Host "FTP / cPanel username (use mattt, the one that worked)"
}
if (-not $env:MAT77_FTP_PASSWORD) {
  $secure = Read-Host "cPanel password (it will not show)" -AsSecureString
  $env:MAT77_FTP_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  )
}

Set-Location $frontend
& (Join-Path $frontend "scripts\deploy-frontend-ftp.ps1")
if ($LASTEXITCODE -ne 0) { throw "Frontend upload failed" }

Set-Location $backend
& (Join-Path $backend "scripts\deploy-ftp.ps1")
if ($LASTEXITCODE -ne 0) { throw "API upload failed" }

$env:MAT77_FTP_PASSWORD = $null

Write-Host ""
Write-Host "Upload finished."
Write-Host "Open https://test.mattt77.com"
Write-Host "Open https://admin.mattt77.com"
Write-Host "Open https://api.mattt77.com/health"
Write-Host "If health is 500, click Restart in Setup Node.js App."
