# Pruebas y Evidencias de Control de Versionamiento (Git & GitHub)

**Repositorio Oficial:** `https://github.com/Fern-411/Farmacias.git`  
**Estándar Aplicado:** Git Flow (Ramas `feature/*`, `test/*`, `main`), Pull Requests, *Conventional Commits* y *Semantic Versioning (SemVer 2.0.0)*.

---

## 1. Resumen Cuantitativo de Trazabilidad Git

| Métrica de Versionamiento | Valor Real Verificado | Comando de Auditoría |
|---|---|---|
| **Total de Commits en `main`** | 64+ commits incrementales | `git rev-list --count HEAD` |
| **Pull Requests Fusionados** | **9 Pull Requests (`#1` a `#9`)** + Merges colaborativos | `git log --merges --oneline` |
| **Ramas Remotas Activas** | 10 ramas (`main`, `feature/01`..`08`, `test/09`) | `git branch -r` |
| **Colaboradores en Historial** | Ronny Mendoza, HerreraVillanuevaLuisJavier, Fern-411 | `git shortlog -sn --all` |
| **Etiquetas de Versión (Tags SemVer)** | `v1.0.0`, `v1.1.0`, `v1.2.0`, `v1.3.0`, `v2.0.0` | `git tag -l -n1` |
| **Manifiestos Sincronizados** | `package.json` (`2.0.0`), `frontend/package.json` (`2.0.0`), `CHANGELOG.md` | Verificado en raíz y frontend |

---

## 2. Historial de Pull Requests y Ramas Integradas

| PR | Rama Origen | Descripción del Módulo Versionado | Hash Merge |
|---|---|---|---|
| **PR #1** | `feature/01-arquitectura-backend-docker` | Arquitectura de microservicios Spring Boot y orquestación Docker | `a671943` |
| **PR #2** | `feature/02-auth-service-rbac` | Microservicio de autenticación, roles RBAC y seguridad | `e73386d` |
| **PR #3** | `feature/03-inventario-geocercano` | Buscador geocercano Haversine (`<10 km`) | `98a2f02` |
| **PR #4** | `feature/04-gestion-productos-kardex` | Catálogo de productos DIGEMID y Kardex BPA | `fc76240` |
| **PR #5** | `feature/05-gestion-sedes` | Gestión nacional de 15 sucursales y CD Huachipa | `5352da9` |
| **PR #6** | `feature/06-alertas-predictivas` | Motor de alertas predictivas y semáforo FEFO 90/60/30d | `b35d4e5` |
| **PR #7** | `feature/07-traslados-gre-sunat` | Traslados express y Guía de Remisión Electrónica GRE QR | `6deba5b` |
| **PR #8** | `feature/08-ui-ux-fluid-layout` | Diseño responsivo integral y modales interactivos | `51fe99d` |
| **PR #9** | `test/09-qa-pruebas-sistema` | Evidencias QA del sistema y presentación ejecutiva | `dfc3a09` |
| **Merge Col.** | `origin/main` (HerreraVillanuevaLuisJavier) | Actuator/Prometheus, JUnit 4 módulos, scripts Cron y CI | `d0d44d2` / `4829b18` |

---

## 3. Etiquetas de Versionamiento Semántico (Git Tags)

| Tag SemVer | Hito / Release | Estado |
|---|---|---|
| **`v1.0.0`** | Línea base funcional completa tras integración de PRs #1 a #9 | Etiquetado en `dfc3a09` |
| **`v1.1.0`** | Migración a PostgreSQL (8 tablas), Guava, Apache POI, Apache Commons y Logback | Etiquetado en `c654649` |
| **`v1.2.0`** | Suite automatizada de Pruebas TDD y Seguridad OWASP / Ley N° 29733 (S13–S14) | Etiquetado en `51ad738` |
| **`v1.3.0`** | Integración colaborativa: Actuator/Prometheus, scripts mantenimiento y correcciones Postgres/CORS | Etiquetado en `4829b18` |
| **`v2.0.0`** | **Release Final S18:** Observabilidad en 5 servicios, Plan SLA, sistema actualizado y entregables | Etiquetado en `HEAD` |

---

## 4. Validación Automática en CI/CD por cada Commit y PR
Cada *push* o *pull request* hacia `main` dispara `.github/workflows/ci-cd.yml` (compilación Frontend React + `mvn -B clean package` con pruebas JUnit 5), garantizando que ninguna versión sea promovida con errores de compilación o regresión.
