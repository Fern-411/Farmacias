#!/bin/bash
# Script de limpieza de logs (elimina logs con mas de 30 dias) - Farmacias Peruanas

LOG_DIR="$(cd "$(dirname "$0")/.." && pwd)/logs"

if [ -d "$LOG_DIR" ]; then
    find "$LOG_DIR" -type f -name "*.log" -mtime +30 -delete
fi

echo "Limpieza de logs completada"
exit 0
