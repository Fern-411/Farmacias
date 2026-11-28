# 📊 Informe de Monitoreo – SIIP Farmacias Peruanas (Farmacias-1)

**Fecha y hora de la medición:** 2026-11-27 (America/Lima, UTC-5) — durante la sesión de monitoreo con Actuator + Micrometer/Prometheus.

**Alcance medido:** Microservicio `service-inventario` (puerto 8081, base de datos H2 en memoria, `GET /api/v1/inventario/buscar`).

---

## 1. Salud

**Comando:** `Invoke-RestMethod http://localhost:8081/actuator/health` (equivalente a `GET /actuator/health`)

**Salida real de `/actuator/health`:**

```json
{
  "status": "UP",
  "components": {
    "db": { "status": "UP", "details": { "database": "H2", "validationQuery": "isValid()" } },
    "diskSpace": { "status": "UP", "details": { "total": 510833717248, "free": 248270934016, "threshold": 10485760, "path": "C:\\Users\\Danie\\Documents\\UTP2026\\SIIP\\Farmacias-1\\backend\\service-inventario\\.", "exists": true } },
    "livenessState": { "status": "UP" },
    "ping": { "status": "UP" },
    "readinessState": { "status": "UP" }
  },
  "groups": ["liveness", "readiness"]
}
```

**Resultado:** `status = UP`. Base de datos (H2) **UP**, disco **UP**, liveness **UP**, readiness **UP**.

---

## 2. CPU

**Comando:** `Invoke-RestMethod http://localhost:8081/actuator/metrics/process.cpu.usage`

**Valor real:** `0.0004028622316913043` (unidad: fracción, rango 0–1)

**Convertido a porcentaje:** `0.0004028622316913043 × 100 = 0.04%`

---

## 3. Memoria

**Comando:** `Invoke-RestMethod http://localhost:8081/actuator/metrics/jvm.memory.used` y `.../jvm.memory.max`

| Métrica | Valor (bytes) | Valor (MB) |
|---|---|---|
| `jvm.memory.used` | 115,823,224 | **110.48 MB** |
| `jvm.memory.max` | 5,213,519,869 | **4,975.87 MB** (~4.75 GB) |

---

## 4. /buscar – Nº de solicitudes, tiempo promedio y máximo

**Acciones:** 20 llamadas consecutivas a `GET /api/v1/inventario/buscar?medicamento=Amoxicilina` + consulta del metric `http.server.requests`.

**Comando de métrica:** `Invoke-RestMethod "http://localhost:8081/actuator/metrics/http.server.requests?tag=uri:/api/v1/inventario/buscar"`

**Resultado del metric:**

| Statistic | Valor |
|---|---|
| COUNT | 20.0 |
| TOTAL_TIME | 0.111312 segundos |
| MAX | 0.0747245 segundos |

**Cálculos:**
- **Tiempo promedio:** 0.111312 s / 20 = **0.0055666 s = 5.57 ms**
- **Tiempo máximo:** 0.0747245 s = **74.72 ms**

---

## 5. Log de service-inventario (10 líneas reales)

Tomado del log del arranque (`C:\Users\Danie\AppData\Local\Temp\opencode\mvn-run-inventario.log`):

```text
2026-11-27T22:56:48.344-05:00 INFO 24924 --- [service-inventario] [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port 8081 (http) with context path ''
2026-11-27T22:56:48.358-05:00 INFO 24924 --- [service-inventario] [           main] c.f.inventario.InventarioApplication     : Started InventarioApplication in 6.274 seconds (process running for 6.847)
>>> [MS-INVENTARIO] Microservicio de Inventario & Buscador <10km iniciado en puerto 8081
2026-11-27T23:09:13.331-05:00 WARN 24924 --- [service-inventario] [l-1 housekeeper] com.zaxxer.hikari.pool.HikariPool        : HikariPool-1 - Thread starvation or clock leap detected (housekeeper delta=12m26s614ms577µs300ns).
2026-11-27T23:18:45.529-05:00 WARN 24924 --- [service-inventario] [l-1 housekeeper] com.zaxxer.hikari.pool.HikariPool        : HikariPool-1 - Thread starvation or clock leap detected (housekeeper delta=6m2s189ms69µs300ns).
2026-11-27T23:33:30.751-05:00 WARN 24924 --- [service-inventario] [l-1 housekeeper] com.zaxxer.hikari.pool.HikariPool        : HikariPool-1 - Thread starvation or clock leap detected (housekeeper delta=8m15s191ms791µs900ns).
2026-11-27T23:34:05.651-05:00 INFO 24924 --- [service-inventario] [nio-8081-exec-6] o.a.c.c.C.[Tomcat].[localhost].[/]       : Initializing Spring DispatcherServlet 'dispatcherServlet'
2026-11-27T23:34:05.652-05:00 INFO 24924 --- [service-inventario] [nio-8081-exec-6] o.s.web.servlet.DispatcherServlet        : Initializing Servlet 'dispatcherServlet'
2026-11-27T23:34:05.653-05:00 INFO 24924 --- [service-inventario] [nio-8081-exec-6] o.s.web.servlet.DispatcherServlet        : Completed initialization in 1 ms
2026-11-27T22:56:48.231-05:00 INFO 24924 --- [service-inventario] [           main] o.s.b.a.e.web.EndpointLinksResolver      : Exposing 5 endpoint(s) beneath base path '/actuator'
2026-11-27T22:56:48.344-05:00 INFO 24924 --- [service-inventario] [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port 8081 (http) with context path ''
2026-11-27T22:56:48.358-05:00 INFO 24924 --- [service-inventario] [           main] c.f.inventario.InventarioApplication     : Started InventarioApplication in 6.274 seconds (process running for 6.847)
```

---

## 6. Seguridad en service-auth (auditoría Logback)

**Estado: NO MEDIDO** – El microservicio `service-auth` **no pudo levantarse** en esta sesión porque el demonio de Docker no estaba disponible (`docker info` → *"failed to connect to the docker API"*). Por lo tanto no se realizaron logins ni se copiaron líneas de `logs/siip-security-audit.log`.

---

## 7. Control de acceso

**Consulta sin credenciales:** `GET /actuator/metrics/process.cpu.usage` (sin token ni Basic Auth)

**Código HTTP resultante:** **200 OK** – El endpoint Actuator responde sin autenticación (el servicio no tiene Spring Security web configurado).

---

## 8. /actuator/prometheus – Primeras 20 líneas

**Comando:** `Invoke-RestMethod http://localhost:8081/actuator/prometheus`

**Primeras 20 líneas reales:**

```text
# HELP jvm_gc_max_data_size_bytes Max size of long-lived heap memory pool
# TYPE jvm_gc_max_data_size_bytes gauge
jvm_gc_max_data_size_bytes{application="service-inventario",} 4.0894464E9
# HELP tomcat_sessions_alive_max_seconds  
# TYPE tomcat_sessions_alive_max_seconds gauge
tomcat_sessions_alive_max_seconds{application="service-inventario",} 0.0
# HELP tomcat_sessions_active_max_sessions  
# TYPE tomcat_sessions_active_max_sessions gauge
tomcat_sessions_active_max_sessions{application="service-inventario",} 0.0
# HELP executor_pool_max_threads The maximum allowed number of threads in the pool
# TYPE executor_pool_max_threads gauge
executor_pool_max_threads{application="service-inventario",name="applicationTaskExecutor",} 2.147483647E9
# HELP executor_queue_remaining_tasks The number of additional elements that this queue can ideally accept without blocking
# TYPE executor_queue_remaining_tasks gauge
executor_queue_remaining_tasks{application="service-inventario",name="applicationTaskExecutor",} 2.147483647E9
# HELP jvm_threads_states_threads The current number of threads
# TYPE jvm_threads_states_threads gauge
jvm_threads_states_threads{application="service-inventario",state="terminated",} 0.0
jvm_threads_states_threads{application="service-inventario",state="runnable",} 8.0
jvm_threads_states_threads{application="service-inventario",state="new",} 0.0
# HELP system_cpu_usage The "recent cpu usage" of the system the application is running in
# TYPE system_cpu_usage gauge
system_cpu_usage{application="service-inventario",} 0.22591398849308375
# HELP jvm_memory_used_bytes The amount of used memory
# TYPE jvm_memory_used_bytes gauge
jvm_memory_used_bytes{application="service-inventario",area="nonheap",id="Metaspace",} 5.8132984E7
jvm_memory_used_bytes{application="service-inventario",area="nonheap",id="Compressed Class Space",} 8379952.0
jvm_memory_used_bytes{application="service-inventario",area="heap",id="G1 Eden Space",} 1.6777216E7
jvm_memory_used_bytes{application="service-inventario",area="heap",id="G1 Survivor Space",} 2530664.0
jvm_memory_used_bytes{application="service-inventario",area="nonheap",id="CodeCache",} 8376704.0
jvm_memory_used_bytes{application="service-inventario",area="heap",id="G1 Old Gen",} 2.9289432E7
```

---

## 9. Tabla resumen

| Métrica | Valor | Detalle |
|---|---|---|
| **Salud** | **UP** | db H2: UP, disco: UP, liveness: UP, readiness: UP |
| **CPU (process)** | **0.04%** | `process.cpu.usage` = 0.0004028 → ×100 |
| **Memoria (used / max)** | **110.48 MB / 4,975.87 MB** | `jvm.memory.used` / `jvm.memory.max` |
| **Nº solicitudes /buscar** | **20** | COUNT = 20 |
| **Tiempo promedio /buscar** | **5.57 ms** | 0.111312 s / 20 |
| **Tiempo máximo /buscar** | **74.72 ms** | MAX = 0.0747245 s |

---

## Notas

- El promedio se calculó dividiendo el tiempo total entre el número de solicitudes: `0.111312 s / 20 = 0.0055666 s = 5.57 ms`.
- Los datos anteriores salen de comandos reales ejecutados contra el microservicio levantado en el puerto 8081.
