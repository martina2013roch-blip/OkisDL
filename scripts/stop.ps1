# Para OkisDL sin borrar los datos guardados.
# Uso:  .\scripts\stop.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

docker compose -f docker-compose.yml -f docker-compose.dev.yml down
if ($LASTEXITCODE -ne 0) {
    throw "No se han podido parar los contenedores."
}

Write-Host "OkisDL parado. Los datos se conservan." -ForegroundColor Green
