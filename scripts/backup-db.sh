#!/bin/bash
# Script de backup automatico de la base de datos PostgreSQL - Farmacias Peruanas

CONTAINER_NAME="siip-postgres-db"
DATABASE="siip_farmacias_db"
USER="siip_admin"
BACKUP_DIR="$(cd "$(dirname "$0")/.." && pwd)/backups"

mkdir -p "$BACKUP_DIR"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/siip_farmacias_db_${TIMESTAMP}.sql"

if docker exec "$CONTAINER_NAME" pg_dump -U "$USER" -d "$DATABASE" > "$BACKUP_FILE"; then
    echo "Backup exitoso: $BACKUP_FILE"
    find "$BACKUP_DIR" -name "*.sql" -mtime +7 -delete
    exit 0
else
    echo "Error: no se pudo generar el backup"
    rm -f "$BACKUP_FILE"
    exit 1
fi
