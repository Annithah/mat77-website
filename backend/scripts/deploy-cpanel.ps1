param(
  [string]$HostName = "cpanel.enoveta.com",
  [string]$User = "matttt",
  [int]$Port = 22,
  [string]$RemoteDir = "/home/matttt/matt77-backend"
)

$ErrorActionPreference = "Stop"
$backend = Split-Path $PSScriptRoot -Parent
Set-Location $backend

Write-Host "Building API..."
npm run build
if ($LASTEXITCODE -ne 0) { throw "Backend build failed" }

$key = Join-Path $env:USERPROFILE ".ssh\mat77_cpanel"
$target = "${User}@${HostName}:$RemoteDir"

Write-Host "Uploading files to $target"

scp -i $key -P $Port -r "$backend\dist" "${target}/"
scp -i $key -P $Port -r "$backend\sql" "${target}/"
scp -i $key -P $Port -r "$backend\src" "${target}/"
scp -i $key -P $Port "$backend\server.cjs" "${target}/"
scp -i $key -P $Port "$backend\app.js" "${target}/"
scp -i $key -P $Port "$backend\package.json" "${target}/"
scp -i $key -P $Port "$backend\package-lock.json" "${target}/"

Write-Host "Installing packages on the server..."
ssh -i $key -p $Port "$User@$HostName" "cd $RemoteDir && npm install --omit=dev"

Write-Host "Done. Restart the Node app in cPanel: Setup Node.js App -> Restart"
Write-Host "Then open https://test.mattt77.com/health"
