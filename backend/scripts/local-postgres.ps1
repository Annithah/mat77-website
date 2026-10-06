param(
  [ValidateSet("start", "stop", "status")]
  [string]$Action = "start"
)

$ErrorActionPreference = "Stop"
$pgBin = "C:\Program Files\PostgreSQL\18\bin"
if (-not (Test-Path (Join-Path $pgBin "initdb.exe"))) {
  $pgBin = "C:\Program Files\PostgreSQL\17\bin"
}
if (-not (Test-Path (Join-Path $pgBin "initdb.exe"))) {
  throw "PostgreSQL binaries were not found. Install PostgreSQL 17 or 18 first."
}

$data = Join-Path $env:LOCALAPPDATA "mat77-postgres\data"
$logDir = Join-Path $env:LOCALAPPDATA "mat77-postgres"
$log = Join-Path $logDir "postgres.log"
$port = 5434
$password = "Mat77Local!"
$initdb = Join-Path $pgBin "initdb.exe"
$pgCtl = Join-Path $pgBin "pg_ctl.exe"
$psql = Join-Path $pgBin "psql.exe"
$pgIsReady = Join-Path $pgBin "pg_isready.exe"

New-Item -ItemType Directory -Force -Path $logDir | Out-Null

function Is-Running {
  & $pgIsReady -h 127.0.0.1 -p $port -q
  return ($LASTEXITCODE -eq 0)
}

if ($Action -eq "status") {
  if (Is-Running) { Write-Host "mat77 postgres is running on port $port"; exit 0 }
  Write-Host "mat77 postgres is not running"; exit 1
}

if ($Action -eq "stop") {
  if (Test-Path $data) { & $pgCtl stop -D $data -m fast | Out-Host }
  exit 0
}

if (-not (Test-Path (Join-Path $data "PG_VERSION"))) {
  $pwFile = Join-Path $env:TEMP "mat77-postgres-pw.txt"
  [System.IO.File]::WriteAllText($pwFile, $password)
  & $initdb -D $data -U postgres --pwfile=$pwFile --auth=scram-sha-256 -E UTF8 --no-locale | Out-Host
  Remove-Item $pwFile -Force -ErrorAction SilentlyContinue
  Write-Host "Initialized local MAT77 PostgreSQL data directory"
}

if (-not (Is-Running)) {
  & $pgCtl start -D $data -l $log -o "-p $port -h 127.0.0.1" | Out-Host
  Start-Sleep -Seconds 2
}

if (-not (Is-Running)) { throw "PostgreSQL did not start on port $port. Check $log" }

$env:PGPASSWORD = $password
$env:PGCONNECT_TIMEOUT = "8"
$psqlArgs = @("-w", "--no-psqlrc", "-h", "127.0.0.1", "-p", "$port", "-U", "postgres", "-d", "postgres", "-P", "pager=off")
$dbExists = cmd /c "`"$psql`" $($psqlArgs -join ' ') -tAc `"SELECT 1 FROM pg_database WHERE datname='mat77';`""
if ("$dbExists".Trim() -ne "1") {
  cmd /c "`"$psql`" $($psqlArgs -join ' ') -c `"CREATE DATABASE mat77;`"" | Out-Host
  Write-Host "Created database mat77"
} else {
  Write-Host "Database mat77 already exists"
}

Write-Host "LOCAL_POSTGRES_READY port=$port"
