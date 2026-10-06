$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $here "local-postgres.ps1") start
Set-Location (Join-Path $here "..")
npx tsx watch src/index.ts
