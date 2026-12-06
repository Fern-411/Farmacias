# Registro de tareas programadas diarias en Windows Task Scheduler - Farmacias Peruanas

$BackupScript = Join-Path $PSScriptRoot "backup-db.ps1"
$CleanupScript = Join-Path $PSScriptRoot "limpiar-logs.ps1"

$ActionBackup = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$BackupScript`""
$TriggerBackup = New-ScheduledTaskTrigger -Daily -At 02:00
Register-ScheduledTask `
    -TaskName "SIIP_Backup_Database" `
    -Action $ActionBackup `
    -Trigger $TriggerBackup `
    -Description "Backup diario automatizado de la base de datos PostgreSQL SIIP" `
    -Force

$ActionCleanup = New-ScheduledTaskAction `
    -Execute "powershell.exe" `
    -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$CleanupScript`""
$TriggerCleanup = New-ScheduledTaskTrigger -Daily -At 03:00
Register-ScheduledTask `
    -TaskName "SIIP_Limpiar_Logs" `
    -Action $ActionCleanup `
    -Trigger $TriggerCleanup `
    -Description "Limpieza y rotacion diaria de logs SIIP (retencion 30 dias)" `
    -Force

Write-Host "Tareas programadas registradas correctamente: SIIP_Backup_Database (02:00) y SIIP_Limpiar_Logs (03:00)"
