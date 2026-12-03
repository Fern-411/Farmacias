# Script PowerShell de limpieza de logs (elimina logs con mas de 30 dias) - Farmacias Peruanas

$LogDir = Join-Path $PSScriptRoot "..\logs"

if (Test-Path $LogDir) {
    Get-ChildItem -Path $LogDir -Filter *.log | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } | Remove-Item -Force
}

Write-Host "Limpieza de logs completada"
exit 0
