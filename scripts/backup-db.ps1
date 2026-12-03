# Script PowerShell de backup de la base de datos PostgreSQL - Farmacias Peruanas

$ContainerName = "siip-postgres-db"
$Database = "siip_farmacias_db"
$User = "siip_admin"
$BackupDir = Join-Path $PSScriptRoot "..\backups"

if (!(Test-Path $BackupDir)) {
    New-Item -ItemType Directory -Path $BackupDir | Out-Null
}

$Timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$BackupFile = Join-Path $BackupDir "siip_farmacias_db_$Timestamp.sql"

docker exec $ContainerName pg_dump -U $User -d $Database > $BackupFile
if ($LASTEXITCODE -eq 0) {
    Write-Host "Backup exitoso: $BackupFile"
    Get-ChildItem -Path $BackupDir -Filter *.sql | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-7) } | Remove-Item -Force
    exit 0
} else {
    Write-Host "Error: no se pudo generar el backup"
    Remove-Item -Path $BackupFile -ErrorAction SilentlyContinue
    exit 1
}
