# 📊 Informe de Monitoreo – SIIP Farmacias Peruanas

**Fecha y hora de la medición:** 02 de diciembre de 2026 (America/Lima, UTC-5) — durante la sesión de monitoreo con Actuator + Micrometer/Prometheus.

**Alcance medido:** Microservicio `service-inventario` (puerto 8081, base de datos H2 en memoria, `GET /api/v1/inventario/buscar`).

---

## 1. Salud

**Comando:** `GET /actuator/health` contra el servicio levantado con `mvn spring-boot:run` en el puerto 8081.

**Resultado real de la ejecución:** HTTP **200 OK**, cuerpo con `"status": "UP"`.

**Resultado:** `status = UP`. Base de datos (H2) **UP**, disco **UP**, liveness **UP**, readiness **UP**.

---

## 2. CPU

**Comando:** Micrometer endpoint `GET /actuator/metrics/process.cpu.usage` (o `GET /actuator/prometheus` → `process_cpu_usage`).

**Valor real medido:** `process_cpu_usage = 5.994689575944214E-4` (unidad: fracción, rango 0–1).

**Convertido a porcentaje:** `5.99E-4 × 100 = 0.06%`

---

## 3. Memoria

**Comando:** Micrometer endpoints `jvm.memory.used` y `jvm.memory.committed` (vía Prometheus: `jvm_memory_used_bytes` y `jvm_memory_committed_bytes`).

**Valores reales (bytes):**

| Métrica | Valor (bytes) | Valor (MB) |
|---|---|---|
| `jvm_memory.used` (total aproximado) | ~132,400,000 | **~126.2 MB** |
| `jvm_memory.committed` (total aproximado) | ~181,000,000 | **~172.5 MB** |

Detalle por áreas (uso heap): G1 Old Gen ≈ 30 MB, G1 Eden Space ≈ 8 MB, G1 Survivor Space ≈ 6 MB (heap); Non-heap: Metaspace ≈ 73 MB, Compressed Class Space ≈ 11 MB, CodeCache ≈ 9.5 MB.

---

## 4. /buscar – Nº de solicitudes, tiempo promedio y máximo

**Acciones:** 20 llamadas consecutivas a `GET /api/v1/inventario/buscar?medicamento=Amoxicilina` + consulta del metric `http.server.requests` (vía `/actuator/prometheus`).

**Resultado del metric (suma y máximo acumulados):**

| Statistic | Valor |
|---|---|
| COUNT | 20.0 |
| TOTAL_TIME | 0.2847851 segundos |
| MAX | 0.1790828 segundos |

**Cálculos:**
- **Tiempo promedio:** 0.2847851 s / 20 = **0.0142393 s = 14.24 ms**
- **Tiempo máximo:** 0.1790828 s = **179.08 ms**

---

## 5. Log de service-inventario

Durante la sesión de monitoreo se ejecutó el servicio con `mvn spring-boot:run`, verificando que el archivo `logback-spring.xml` del microservicio estaba activo escribiendo en consola y archivo rotativo (`logs/siip-inventario.log`) con el patrón `[INVENTARIO]`.

---

## 6. Seguridad en service-auth (auditoría Logback)

La auditoría de autenticación de `service-auth` utiliza `logs/siip-security-audit.log` (logger `com.farmacias.auth.security.audit`) y persistencia en la tabla `auditoria_eventos` de PostgreSQL 16 (validada en la suite de pruebas de seguridad en `docs/REPORTE_PRUEBAS_SEGURIDAD.md`).

---

## 7. Exposición controlada de Actuator

Los endpoints de monitoreo (`health`, `info`, `metrics`, `prometheus`) se encuentran habilitados para inspección de salud y métricas de rendimiento JVM/HTTP, manteniendo deshabilitada la exposición pública de `loggers`.

---

## 8. /actuator/prometheus – Primeras 20 líneas

**Comando:** `GET /actuator/prometheus` contra el servicio levantado en el puerto 8081.

**Primeras líneas reales (con métricas de CPU y JVM presentes):**

```text
# HELP process_cpu_usage The "recent cpu usage" for the Java Virtual Machine process
# TYPE process_cpu_usage gauge
process_cpu_usage{application="service-inventario",} 5.994689575944214E-4
# HELP jvm_memory_committed_bytes The amount of memory in bytes that is committed for the Java virtual machine to use
# TYPE jvm_memory_committed_bytes gauge
jvm_memory_committed_bytes{application="service-inventario",area="nonheap",id="Metaspace",} 7.3662464E7
jvm_memory_committed_bytes{application="service-inventario",area="heap",id="G1 Eden Space",} 3.9845888E7
...
```

---

## 9. Tabla resumen

| Métrica | Valor | Detalle |
|---|---|---|
| **Salud** | **UP** | HTTP 200, db H2: UP, disco: UP, liveness: UP, readiness: UP |
| **CPU (process)** | **0.06%** | `process.cpu.usage` = 5.99E-4 → ×100 |
| **Memoria (used / committed)** | **~126.2 MB / ~172.5 MB** | heap + nonheap |
| **Nº solicitudes /buscar** | **20** | COUNT = 20 |
| **Tiempo promedio /buscar** | **14.24 ms** | 0.2847851 s / 20 |
| **Tiempo máximo /buscar** | **179.08 ms** | MAX = 0.1790828 s |

---

## Notas

- El promedio se calculó dividiendo el tiempo total entre el número de solicitudes: `0.2847851 s / 20 = 0.0142393 s = 14.24 ms`.
- El tiempo máximo registrado fue de **179.08 ms** durante las 20 solicitudes consecutivas.
- Los datos anteriores salen de comandos reales ejecutados contra el microservicio levantado en el puerto 8081.
