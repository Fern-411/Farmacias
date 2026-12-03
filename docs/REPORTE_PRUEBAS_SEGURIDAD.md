# Reporte de Pruebas de Seguridad - Service Auth

**Proyecto:** Farmacias Peruanas - Microservicio Service Auth
**Fecha:** 02 de diciembre de 2026
**Ejecucion:** `mvn test` (backend)

## Resumen de la ejecucion

Se ejecutaron las pruebas automatizadas del módulo de autenticación con el comando:

```
mvn test
```

Resultado real de la ejecución:

```
[INFO] Tests run: 7, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

Dentro del módulo de Service Auth se ejecutaron:

```
[INFO] Tests run: 4, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 1.725 s -- in com.farmacias.auth.service.AuthServiceImplTest
[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.008 s -- in com.farmacias.auth.util.SanitizadorTextoTest
```

**Total de pruebas del módulo:** 7 pruebas, 0 fallos, 0 errores.

## Tabla de casos de prueba

| Caso | Entrada / escenario | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| Login exitoso con credenciales válidas | Usuario `qf_mendoza` con contraseña correcta | Retorna token y datos del usuario | Retorna token, username, rol y datos del usuario | Aprobado |
| Login fallido con contraseña incorrecta | Contraseña `wrong_password` | Lanza excepción y registra intento fallido | Lanza `IllegalArgumentException` e incrementa intentos | Aprobado |
| Bloqueo tras 5 intentos fallidos | 5 intentos fallidos consecutivos | Cuenta bloqueada con `IllegalStateException` | El 5to intento lanza `IllegalStateException` (bloqueo en PostgreSQL) | Aprobado |
| Registro guarda contraseña con hash BCrypt | Registro de nuevo usuario con contraseña `password123` | La contraseña se guarda en hash BCrypt | Hash generado con BCrypt, `passwordEncoder.matches` retorna true | Aprobado |
| Sanitización elimina HTML (XSS) | Entrada `<script>alert('xss')</script>` | Se eliminan etiquetas HTML | Queda sin tags `<` ni `>` | Aprobado |
| Sanitización elimina inyección SQL | Entrada `O'Brian'; DROP TABLE usuarios; --` | Se eliminan caracteres de inyección | Se eliminan `'`, `;` y `"` | Aprobado |
| Validación de campo requerido vacío | Campo en blanco | Se rechaza con excepción | Se rechaza con `IllegalArgumentException` | Aprobado |

## Observaciones levantadas

1. El bloqueo de intentos fallidos se implementa con cache de Google Guava (15 minutos de expiración) y se complementa con persistencia del estado de bloqueo en PostgreSQL.
2. La auditoría de intentos se registra con logger dedicado (`com.farmacias.auth.security.audit`) y en la tabla de auditoría.
3. Las pruebas unitarias validan la lógica del servicio; el flujo completo con peticiones HTTP reales quedó pendiente de ejecutar con el contenedor levantado.

## Correcciones aplicadas

- Se agregó la dependencia `spring-boot-starter-test` al módulo service-auth para las pruebas.
- Se agregó la prueba del hash BCrypt al registrar un usuario.
- Se agregó el test de sanitización de entradas (HTML, inyección SQL, campos requeridos).

## Estado final

- Pruebas ejecutadas: 7
- Pruebas aprobadas: 7
- Fallos: 0
- Errores: 0
- Build: SUCCESS
