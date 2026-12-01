# Arranca OkisDL en modo desarrollo.
# Uso:  .\scripts\start-dev.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build
if ($LASTEXITCODE -ne 0) {
    throw "No se ha podido arrancar. Comprueba que Docker Desktop está abierto."
}

Write-Host ""
Write-Host "OkisDL está en marcha: http://localhost:8080" -ForegroundColor Green
Write-Host "Para pararlo: .\scripts\stop.ps1"
