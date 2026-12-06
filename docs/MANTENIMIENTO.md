# Documento de Mantenimiento - Farmacias Peruanas

## 1. Backup de la base de datos

### Que hace el script

El script `scripts/backup-db.ps1` (Windows) o `scripts/backup-db.sh` (Linux) genera un volcado de PostgreSQL con `pg_dump` usando `docker exec` sobre el contenedor `siip-postgres-db` (base `siip_farmacias_db`, usuario `siip_admin`).

El archivo se guarda en la carpeta `backups/` con fecha en el nombre, por ejemplo:

```
backups/siip_farmacias_db_20261202_020000.sql
```

Cada ejecucion elimina los backups de mas de 7 dias.

### Como ejecutar el backup

```
.\scripts\backup-db.ps1
```

o

```
bash scripts/backup-db.sh
```

### Como restaurar un backup

```
docker exec -i siip-postgres-db psql -U siip_admin -d siip_farmacias_db < backups/siip_farmacias_db_20261202_020000.sql
```

## 2. Limpieza de logs

### Que hace el script

Los scripts `scripts/limpiar-logs.ps1` y `scripts/limpiar-logs.sh` eliminan los archivos de log de mas de 30 dias de la carpeta `logs/`.

### Como ejecutar la limpieza

```
.\scripts\limpiar-logs.ps1
```

o

```
bash scripts/limpiar-logs.sh
```

## 3. Tareas programadas

### Windows

Con el script `scripts/programar-tareas.ps1` se registran de forma idempotente (`-Force`) dos tareas diarias en el Programador de Tareas de Windows ejecutando `powershell.exe -NoProfile -ExecutionPolicy Bypass`:

- `SIIP_Backup_Database` a las 02:00 (backup diario de PostgreSQL en `backups/` con retención de 7 días).
- `SIIP_Limpiar_Logs` a las 03:00 (limpieza de logs antiguos de más de 30 días en `logs/`).

### Linux / cualquier sistema

Con el archivo `scripts/crontab.txt` se definen las tareas:

```
# Backup diario de la base de datos (02:00)
0 2 * * * /ruta/scripts/backup-db.sh

# Limpieza de logs diaria (03:00)
0 3 * * * /ruta/scripts/limpiar-logs.sh
```

## 4. Workflow de pruebas programadas

El workflow `.github/workflows/tests.yml` se ejecuta con:

- `schedule` diario (cron `0 6 * * *`).
- `workflow_dispatch` para ejecución manual.

Compila y ejecuta tanto las pruebas unitarias del backend (`mvn -B clean package` con JUnit 5) como el linter (`npm run lint`), pruebas de lógica/seguridad (`node --test test/*.test.js`) y build de producción del frontend (`npm run build`).

## 5. Verificacion

- Los scripts de limpieza de logs fueron ejecutados sin errores.
- El backup de la base de datos NO se pudo probar porque el demonio de Docker no esta disponible en el entorno.
