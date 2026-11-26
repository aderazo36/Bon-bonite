# Estrategia y casos de prueba — Bon-bonite

## Alcance y enfoque

Se prueba la interfaz pública E2E en Chromium sobre un ambiente configurable. La suite combina verificaciones de navegación de bajo riesgo y tres flujos solicitados: agregar un producto al carrito, registrar una cuenta y editar datos de una cuenta QA. Las páginas encapsulan interacciones en `tests/e2e/pages/`; los casos viven en archivos `.spec.ts`. Los localizadores usan roles, nombres y rótulos observados en el contenido público y deben revalidarse cuando el sitio cambie.

No se confirma compra ni se atraviesa la pasarela de pagos. Para habilitar registro y edición se requieren datos sintéticos y una cuenta QA autorizada. Los resultados adjuntan capturas, video y trace al fallar. No se guardan contraseñas, cookies ni datos de clientes en el repositorio.

## Matriz de módulos

| Área | Validación | Evidencia |
|---|---|---|
| Zapatos | Enlace publicado en portada | Reporte HTML |
| Bolsos | Enlace publicado en portada | Reporte HTML |
| Cinturones | Enlace publicado en portada | Reporte HTML |
| Accesorios | Enlace publicado en portada | Reporte HTML |
| Outlet | Enlace publicado en portada | Reporte HTML |
| PQRS | Enlace publicado en portada | Reporte HTML |
| Mi cuenta | Enlace y formulario público de acceso/registro | Reporte HTML |
| Bonos de regalo | Enlace publicado en portada | Reporte HTML |
| Account | Ruta autenticada `/mi-cuenta/`; requiere usuario QA para la edición | Reporte HTML si se habilita |

La cobertura de catálogo es de navegación/enlace, no una validación funcional completa de filtros, disponibilidad o contenido de cada ficha.

En la corrida del 26-11-2026 pasaron las dos pruebas públicas de módulos y formularios. Los tres flujos transaccionales/de usuario quedaron omitidos por falta de configuración QA; no se reportan como validados.

## Caso 1 — Compra de producto (pre-pago)

- **Objetivo:** seleccionar una talla y comprobar que el producto entra al carrito.
- **Precondiciones:** `PRODUCT_URL` apunta a una ficha disponible; talla 36 está publicada. No se inicia sesión.
- **Datos:** URL del producto; talla 36 (ajustar el localizador si la ficha seleccionada ofrece otra talla).
- **Pasos:** abrir la ficha; comprobar nombre; seleccionar talla; pulsar “Añadir al carrito”.
- **Resultado esperado:** contador del carrito muestra 1.
- **Evidencia:** reporte Playwright, captura/video/trace ante fallo.
- **Límite:** detiene el flujo antes de checkout/pago. El producto de referencia se mostró agotado al inspeccionar el sitio y el caso se omite mientras el aviso de agotado esté presente.

## Caso 2 — Registro exitoso

- **Objetivo:** registrar usuario sintético y comprobar acceso posterior a Mi cuenta.
- **Precondiciones:** credenciales y datos sintéticos únicos en `.env`; servicio disponible; no CAPTCHA.
- **Datos:** `TEST_ID_NUMBER`, `TEST_FIRST_NAME`, `TEST_LAST_NAME`, `TEST_EMAIL`, `TEST_PASSWORD`.
- **Pasos:** abrir `/mi-cuenta/`; completar cédula, nombres, apellidos, correo y contraseñas; aceptar tratamiento de datos; pulsar “Registrarme”.
- **Resultado esperado:** el mensaje visible de registro exitoso, configurado como `REGISTRATION_SUCCESS_TEXT` después de confirmarlo en el entorno de QA.
- **Evidencia:** reporte Playwright, captura/video/trace ante fallo.
- **Riesgos:** registro real en el sitio público genera datos persistentes; no ejecutarlo con información real. CAPTCHA o verificación de correo puede detener el caso.

## Caso 3 — Modificación de datos de usuario

- **Objetivo:** iniciar sesión con cuenta QA, modificar un campo de perfil y verificar el valor mostrado.
- **Precondiciones:** `ACCOUNT_ID_NUMBER`, `ACCOUNT_PASSWORD`, `ACCOUNT_EDIT_FIELD_LABEL` y `ACCOUNT_EDIT_VALUE`; cuenta desechable/autorizada, ambiente de QA y un campo que se pueda restaurar.
- **Datos:** valores sintéticos de `.env`; no usar cuenta de cliente.
- **Pasos:** abrir `/mi-cuenta/`; iniciar sesión; localizar el campo por su etiqueta visible configurada; cambiarlo; guardar/actualizar.
- **Resultado esperado:** campo conserva el valor nuevo tras guardar.
- **Evidencia:** reporte Playwright, captura/video/trace ante fallo.
- **Bloqueo:** no se pudo inspeccionar el área autenticada; hay que confirmar formulario, botón de guardado y persistencia. CAPTCHA/login puede bloquear el caso. Restaurar el dato al final cuando el ambiente lo permita.
