# Plan Documentado de Monitoreo y Observabilidad - SIIP Farmacias Peruanas

**Proyecto:** Sistema Inteligente de Inventario y Predicción (SIIP) — InkaFarma / Mifarma  
**Responsable:** Ronny Fernando Mendoza Paucar (U25302314)  
**Estándar de Referencia:** ISO/IEC 25010 (Confiabilidad / Eficiencia de Desempeño) y Spring Boot Actuator + Micrometer/Prometheus

---

## 1. Arquitectura de Monitoreo (Salud, Rendimiento y Auditoría)

Todos los microservicios del ecosistema SIIP (`api-gateway`, `service-auth`, `service-inventario`, `service-prediccion-alertas`, `service-traslados`) integran:

1. **Spring Boot Actuator + Probes de Salud (`/actuator/health`):**
   - Exposición controlada de `health`, `info`, `metrics` y `prometheus` (con `probes.enabled: true` para *liveness* y *readiness* y `show-details: always`).
   - Verificación continua de conectividad a PostgreSQL 16 / H2, espacio en disco y disponibilidad de cada microservicio.
2. **Micrometer + Prometheus (`/actuator/prometheus`):**
   - Exportación de métricas en tiempo real de CPU (`process_cpu_usage`), memoria JVM (`jvm_memory_used_bytes`, `jvm_memory_committed_bytes`), recolección de basura y latencia de peticiones HTTP (`http_server_requests_seconds`).
3. **Logging Estructurado con Logback (`logback-spring.xml`):**
   - Niveles diferenciados (`INFO`, `WARN`, `ERROR`), archivo rotativo diario y por tamaño (`10 MB` por archivo, retención histórica de `30 días` comprimida en `.log.gz` dentro de `logs/archive/`).
   - Logger dedicado de ciberseguridad en `service-auth` (`com.farmacias.auth.security.audit` → `logs/siip-security-audit.log`) complementado con persistencia en la tabla `auditoria_eventos` de PostgreSQL.

---

## 2. Niveles de Log Estructurados por Servicio

| Microservicio | Archivo Logback | Patrón / Etiqueta | Uso de Niveles Implementado |
|---|---|---|---|
| `api-gateway` (8080) | `logs/siip-gateway.log` | `[API-GATEWAY]` | `INFO`: enrutamiento y arranque / `WARN-ERROR`: fallos de gateway o CORS. |
| `service-auth` (8084) | `logs/siip-security-audit.log` | `[AUDIT] [%X{traceId}]` | `INFO`: login exitoso / `WARN`: credenciales inválidas o bloqueo activo / `ERROR`: cuenta bloqueada tras 5 intentos (Guava). |
| `service-inventario` (8081) | `logs/siip-inventario.log` | `[INVENTARIO]` | `INFO`: consulta Haversine `/buscar` / `WARN`: medicamento sin stock disponible / `ERROR`: excepciones de consulta. |
| `service-prediccion-alertas` (8082) | `logs/siip-prediccion.log` | `[PREDICCION-FEFO]` | `INFO`: cálculo de autonomía / `WARN`: alerta FEFO `ROJO_CRITICO` o quiebre inminente (`<= 3` días). |
| `service-traslados` (8083) | `logs/siip-traslados.log` | `[TRASLADOS-GRE]` | `INFO`: emisión GRE SUNAT / `WARN`: ID de traslado inválido / `ERROR`: fallo en generación de guía. |

---

## 3. Métricas Clave Alineadas al Sistema (KPIs Técnicos y de Negocio)

### A. Métricas Técnicas (Infraestructura & Rendimiento)
| Métrica | Fuente / Endpoint | Umbral Normal (Verde) | Umbral Alerta (Amarillo) | Umbral Crítico (Rojo) | Acción Correctiva |
|---|---|---|---|---|---|
| **Disponibilidad de Servicios** | `/actuator/health` | `status = UP` (100%) | Degradación de latencia | `DOWN` / HTTP 5xx | Reinicio automático Docker (`restart: always`) |
| **Latencia `/api/v1/inventario/buscar`** | `http_server_requests_seconds` | Promedio `< 50 ms` | `50 - 150 ms` | `> 200 ms` (p95) | Revisar índices PostgreSQL y pool HikariCP |
| **Uso de CPU del Proceso** | `process_cpu_usage` | `< 60%` (Medido: `0.06%`) | `60% - 80%` | `> 85%` sostenido | Escalar réplica de contenedor / perfilar queries |
| **Uso de Memoria Heap JVM** | `jvm_memory_used_bytes` | `< 70%` | `70% - 85%` | `> 85%` | Ajustar `-Xmx` y revisar fugas de caché |

### B. Métricas de Negocio y Seguridad (Dominio Farmacéutico)
| Indicador Clave (KPI) | Módulo SIIP | Meta / SLA | Umbral de Alerta | Trazabilidad |
|---|---|---|---|---|
| **Tasa de Quiebre de Stock en Ventanilla** | Inventario Geocercano | `< 5%` | `>= 5%` | Disparar búsqueda Haversine (`< 10 km`) y traslado express |
| **Lotes en Semáforo FEFO Rojo** | Predicción y Alertas | `< 30 días` priorizados | `0` lotes vencidos en anaquel | Reasignación o campaña preventiva (`-22%` mermas) |
| **Intentos Fallidos / Fuerza Bruta** | `service-auth` (Guava + Logback) | `< 5` intentos por sesión | `>= 5` intentos (Lock 15 min) | Registro `USER_BLOCKED` en `auditoria_eventos` |
| **Integridad de Guías GRE SUNAT** | Traslados Express | 100% con Hash QR válido | Cualquier rechazo de formato | Auditoría inmediata en Kardex BPA DIGEMID |

---

## 4. Periodicidad y Procedimiento de Revisión
1. **Continuo (Tiempo Real):** Contenedores Docker con política `restart: always` y sondas HTTP Actuator (`probes.enabled: true`).
2. **Diario:** Respaldo automático PostgreSQL (`02:00`), limpieza/rotación de logs >30 días (`03:00`) y ejecución programada de pruebas CI/CD (`06:00`).
3. **Semanal:** Revisión de `logs/siip-security-audit.log` y tabla `auditoria_eventos` para detectar anomalías de acceso por sede.
