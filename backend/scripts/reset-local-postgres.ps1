# Reset forgotten postgres password on PostgreSQL 18 (port 5432),
# create the mat77 database, then restore password authentication.

$ErrorActionPreference = "Continue"
$log = Join-Path $PSScriptRoot "reset-local-postgres.log"
function Log($m) {
  $line = "$(Get-Date -Format o)  $m"
  Add-Content -Path $log -Value $line
  Write-Host $line
}

$pgRoot = "C:\Program Files\PostgreSQL\18"
$pgBin = Join-Path $pgRoot "bin"
$pgData = Join-Path $pgRoot "data"
$pgHba = Join-Path $pgData "pg_hba.conf"
$backup = Join-Path $pgData "pg_hba.conf.mat77.bak"
$password = "Mat77Local!"
$psql = Join-Path $pgBin "psql.exe"
$pgCtl = Join-Path $pgBin "pg_ctl.exe"

try {
  Log "Starting PostgreSQL local reset"

  $pg17Hba = "C:\Program Files\PostgreSQL\17\data\pg_hba.conf"
  if (Test-Path $pg17Hba) {
    (Get-Content $pg17Hba -Raw) -replace "127\.0\.0\.1/32            trust","127.0.0.1/32            scram-sha-256" -replace "::1/128                 trust","::1/128                 scram-sha-256" | Set-Content $pg17Hba -Encoding ascii
    Log "Restored PostgreSQL 17 localhost authentication"
  }
  if (-not (Test-Path $pgHba)) { throw "PostgreSQL 18 data directory not found: $pgHba" }

  Copy-Item $pgHba $backup -Force
  $content = Get-Content $pgHba
  $updated = foreach ($line in $content) {
    if ($line -match '^\s*host\s+all\s+all\s+127\.0\.0\.1/32\s+scram-sha-256') {
      "host    all             all             127.0.0.1/32            trust"
    } elseif ($line -match '^\s*host\s+all\s+all\s+::1/128\s+scram-sha-256') {
      "host    all             all             ::1/128                 trust"
    } else {
      $line
    }
  }
  Set-Content -Path $pgHba -Value $updated -Encoding ascii
  Log "pg_hba.conf set to trust for localhost"

  & $pgCtl reload -D $pgData 2>> $log | Out-Host
  Start-Sleep -Seconds 2

  $env:PGPASSWORD = ""
  & $psql -w -h 127.0.0.1 -p 5432 -U postgres -d postgres -c "ALTER USER postgres WITH PASSWORD '$password';" 2>> $log | Out-Host
  if ($LASTEXITCODE -ne 0) { throw "Could not set postgres password" }
  Log "postgres password updated"

  $dbExists = (& $psql -w -h 127.0.0.1 -p 5432 -U postgres -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='mat77';").Trim()
  if ($dbExists -ne "1") {
    & $psql -w -h 127.0.0.1 -p 5432 -U postgres -d postgres -c "CREATE DATABASE mat77;" 2>> $log | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "Could not create database mat77" }
    Log "Created database mat77"
  } else {
    Log "Database mat77 already exists"
  }

  Copy-Item $backup $pgHba -Force
  & $pgCtl reload -D $pgData 2>> $log | Out-Host
  Log "Restored password authentication"
  Log "PASSWORD_RESET_OK"
  exit 0
}
catch {
  if (Test-Path $backup) {
    Copy-Item $backup $pgHba -Force
    & $pgCtl reload -D $pgData 2>> $log | Out-Null
  }
  Log "FAILED: $($_.Exception.Message)"
  exit 1
}
