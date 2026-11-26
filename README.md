# Automatización E2E Bon-bonite

Suite de pruebas de navegador con **Playwright Test + TypeScript**, patrón Page Object Model (POM) y reportes HTML. El objetivo es verificar la tienda publicada en `https://www.bon-bonite.com/`.

## Evaluación de SANA

El historial muestra que el repositorio nació como plantilla Playwright/Cucumber y luego se adaptó a Sana Commerce para pruebas internas. Conservé Git y su historial. Reutilicé Playwright, TypeScript, la configuración Chromium, el patrón POM y los reportes adjuntos de Playwright. Se retiraron el runner Cucumber duplicado, las páginas y escenarios de Fastener Industries/SauceDemo, la plantilla TodoMVC, `xlsx` (sin uso) y resultados HTML/JSON generados que no representaban esta tienda.

La base tenía Playwright `^1.45.0`, una configuración fija para SauceDemo, código de prueba que apuntaba a una tienda distinta y dependencias/fixtures de dos runners. Se actualizó a Playwright Test `1.65.1` y un único runner. La instalación regenerará `package-lock.json` desde el manifiesto, pues no había Node/npm disponible en el entorno de edición.

**Dato de seguridad:** el repositorio original incluía un archivo de datos con credenciales de Sana Commerce. Ese archivo fue retirado de la versión actual y no se reutiliza. Su valor pudo quedar en commits anteriores del historial; revoca o rota esa contraseña y, si era real, elimina el secreto del historial remoto mediante el proceso de seguridad del equipo.

## Requisitos e instalación

- Node.js 22 o superior y npm.
- Navegador Chromium instalado por Playwright.

```bash
pnpm install
pnpm exec playwright install chromium
```

Copia `.env.example` como `.env` y ajusta `BASE_URL` si se usará un entorno de pruebas. Para registro, llena `REGISTRATION_SUCCESS_TEXT` con el mensaje visible confirmado en QA. Para edición, completa los rótulos exactos del campo y del botón de guardado tras inspeccionar una cuenta QA. No guardes credenciales/datos personales reales en Git. Usa datos sintéticos y una cuenta de QA autorizada. La configuración carga `.env` con Node 22; variables del sistema también son válidas.

## Ejecución

```bash
pnpm test                         # Suite E2E
pnpm test --grep "módulos"       # Cobertura de navegación
pnpm test:headed                  # Navegador visible
pnpm test:ui                      # Interfaz interactiva
pnpm test:report                  # Abrir reporte HTML
pnpm typecheck                    # Comprobación TypeScript
```

Playwright guarda fallos y evidencias en `test-results/` y crea el informe en `playwright-report/` (capturas, video y trace al fallar). Ambos están excluidos de Git.

## Escenarios y alcance

| Caso | Implementación | Estado / condición |
|---|---|---|
| Compra de producto | `tests/e2e/compra-producto.spec.ts` | Selecciona talla y añade al carrito. Se detiene antes de pago/orden. Omite producto agotado; `PRODUCT_URL` selecciona la referencia. |
| Registro exitoso | `tests/e2e/registro-exitoso.spec.ts` | Usa cédula, nombres, apellidos, correo y contraseña sintéticos de `.env`; exige el mensaje de éxito confirmado en QA. |
| Modificar datos | `tests/e2e/modificacion-datos.spec.ts` | Inicia sesión con cuenta QA; exige un rótulo editable `ACCOUNT_EDIT_FIELD_LABEL` y valor de prueba en `.env`. El perfil autenticado no se pudo inspeccionar. |
| Módulos solicitados | `tests/e2e/modulos.spec.ts` | Comprueba presencia y enlace de Zapatos, Bolsos, Cinturones, Accesorios, Outlet, PQRS, Mi cuenta y Bonos de regalo. Account se cubre al autenticar para modificar datos. |

Los casos con datos ausentes se marcan como omitidos con una razón explícita. No se hacen pagos, no se crean órdenes y no se usan cuentas productivas. En la verificación realizada el 26-11-2026, las pruebas públicas de navegación de módulos y formularios de cuenta pasaron; compra, registro con envío y edición autenticada se omitieron por falta de datos QA. Esos flujos todavía no están confirmados. CAPTCHA, autenticación, cambios de contenido, inventario y respuestas del sitio/pasarela pueden bloquearlos.

## Estructura

```text
playwright.config.ts
tests/e2e/
  pages/       # Objetos de página
  *.spec.ts    # Casos E2E
.env.example   # Variables sin secretos
```

## Estrategia de prueba

La estrategia y los tres casos detallados (precondiciones, datos, pasos, resultado esperado y evidencia) están descritos en [`docs/estrategia-y-casos.md`](docs/estrategia-y-casos.md).

## Hoja de ruta

1. Ejecutar navegación y revisar selectores con el equipo de tienda.
2. Proveer ambiente de QA, cuentas sintéticas y producto estable con inventario.
3. Validar visualmente registro y edición; ajustar mensajes de éxito y persistencia.
4. Añadir flujo de checkout sólo en entorno de sandbox con pasarela de pruebas.
5. Añadir navegadores adicionales y CI cuando el sitio y las cuentas estén disponibles.
