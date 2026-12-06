# Changelog - SIIP Farmacias Peruanas (InkaFarma & Mifarma)

Todos los cambios notables del proyecto están documentados bajo **Semantic Versioning (SemVer 2.0.0)** y **Conventional Commits**.

---

## [v2.0.0] - 2026-12-06 (Entrega Proyecto Final S18)
### Agregado
- Observabilidad uniforme (`logback-spring.xml` con niveles `INFO`, `WARN`, `ERROR` y rotación de 30 días + `Actuator` + `Prometheus`) en los **5 microservicios** (`api-gateway`, `service-auth`, `service-inventario`, `service-prediccion-alertas`, `service-traslados`).
- Plan formal de monitoreo y KPIs SLA en `docs/PLAN_DE_MONITOREO.md`.
- Módulo interactivo completo en `frontend/src/pages/DiagramsPage.jsx` ("Proyecto Final & DevOps") con Contexto, FODA, Lean Canvas, 3 Alternativas (`>=50% Java`), Charter/WBS/Gantt, Casos de Uso/SRS, BPMN/MVC/DER, Pruebas/Seguridad, Despliegue/Monitoreo y Mantenimiento/Versionamiento.
- Documentación final integrada (PDF, Word `.docx` y PowerPoint `.pptx` de 17 diapositivas) alineada a la rúbrica `SI53-PROY-2026A`.
- Pruebas de control de versionamiento en `docs/PRUEBAS_VERSIONAMIENTO_GIT.md` y etiquetas SemVer (`v1.0.0` – `v2.0.0`).

---

## [v1.3.0] - 2026-12-05 (Integración Colaborativa, Monitoreo y Mantenimiento)
### Agregado
- Pruebas unitarias JUnit 5 + Mockito en `service-inventario`, `service-prediccion-alertas` y `service-traslados`, más activación de pruebas en `.github/workflows/ci-cd.yml` y workflow programado `.github/workflows/tests.yml`.
- Scripts de mantenimiento automático: `backup-db.ps1`/`.sh` (02:00 AM, retención 7d), `limpiar-logs.ps1`/`.sh` (03:00 AM, retención 30d), `programar-tareas.ps1` y `crontab.txt`.
- Mediciones reales Actuator/Prometheus en `docs/MONITOREO_EVIDENCIAS.md` (`0.06% CPU`, `14.24 ms` latencia promedio en `/buscar`).

### Corregido
- Alineación de entidad `Inventario.java` (`@Table(name = "inventarios")`) y eliminación de driver H2 fijo en `application.yml` para compatibilidad total con PostgreSQL 16 en Docker.
- Respaldo automático de `api.js` (Gateway `:8080` + fallback directo `:8084` / `:8081`) y habilitación de origen CORS `http://localhost:8088`.

---

## [v1.2.0] - 2026-11-13 (Pruebas TDD y Seguridad OWASP — S13 & S14)
### Agregado
- Suites automatizadas en `frontend/test/securityUtils.test.js` y `frontend/test/businessLogic.test.js` (`9/9 PASS`, `oxlint 0 errores`).
- Blindaje OWASP Top 10: BCrypt, RateLimiter deslizante, trampa Honeypot, sanitización Anti-XSS, Data Minimization y Checklist de 40 puntos (Ley N° 29733).

---

## [v1.1.0] - 2026-10-26 (Persistencia PostgreSQL 8 Tablas & Librerías Java)
### Agregado
- Esquema completo PostgreSQL 16 (8 tablas en `scripts/database-seed.sql`) y 5 roles RBAC farmacéuticos.
- Integración empresarial de **Google Guava 33.0.0** (bloqueo 5 intentos), **Apache POI 5.2.5** (Excel Kardex), **Apache Commons Lang3** y **Logback**.

---

## [v1.0.0] - 2026-10-25 (Línea Base Modular — PRs #1 a #9)
### Agregado
- Integración completa mediante Pull Requests `#1` a `#9` de las ramas `feature/01-arquitectura-backend-docker` hasta `feature/08-ui-ux-fluid-layout` y `test/09-qa-pruebas-sistema`.
