# Registro de tareas programadas diarias - Farmacias Peruanas

$ActionBackup = New-ScheduledTaskAction -Execute "$PSScriptRoot\backup-db.ps1"
$TriggerBackup = New-ScheduledTaskTrigger -Daily -At 02:00
Register-ScheduledTask -TaskName "SIIP_Backup_Database" -Action $ActionBackup -Trigger $TriggerBackup -Description "Backup diario de la base de datos SIIP"

$ActionCleanup = New-ScheduledTaskAction -Execute "$PSScriptRoot\limpiar-logs.ps1"
$TriggerCleanup = New-ScheduledTaskTrigger -Daily -At 03:00
Register-ScheduledTask -TaskName "SIIP_Limpiar_Logs" -Action $ActionCleanup -Trigger $TriggerCleanup -Description "Limpieza diaria de logs SIIP"

Write-Host "Tareas programadas registradas"
