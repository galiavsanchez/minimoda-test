# Evaluación · Playwright MCP para el checkout de MiniModa

Fecha: 2026-11-28 · Rama: `practica/clase4-checkout` · Alcance: demo `https://minimoda-navy.vercel.app` (`/checkout` y `/producto/4`).

## 1. Fuente

| Dato | Valor | Estado |
|---|---|---|
| Repo oficial | https://github.com/microsoft/playwright-mcp (README y Releases) | Leído el 2026-11-28 |
| Paquete npm | `@playwright/mcp` (https://www.npmjs.com/package/@playwright/mcp) | La página devolvió HTTP 403. **A VERIFICAR** |
| Licencia | Apache-2.0, según la barra lateral del repo | No leí el archivo LICENSE. **A VERIFICAR** |

## 2. Autor

- La organización `microsoft` en GitHub publica el paquete con el scope `@playwright`, que es el mismo equipo de Playwright.
- No verifiqué que el publicador npm de `@playwright/mcp` sea Microsoft, porque npm devolvió 403. **A VERIFICAR** con `npm view @playwright/mcp maintainers`.

## 3. Versión

- En GitHub Releases, la última versión es **v0.0.86** ("Latest", 18 nov). La página no muestra el año; por la fecha de hoy sería 2026. **A VERIFICAR**
- Las versiones son 0.0.x, o sea pre-1.0. La API de herramientas y los flags cambian seguido; las releases 0.0.84 a 0.0.86 cambian comportamiento.
- **Versión instalada en esta máquina: A VERIFICAR.** Se instaló en la clase 2 con `npx @playwright/mcp@latest`, sin versión fija, así que cada arranque puede bajar una versión distinta. No pude correr `claude mcp get playwright` porque el hook del repo bloquea la terminal del agente.

## 4. Qué hace el servidor

- Es un servidor MCP que le permite a un agente (Claude Code) **manejar un navegador real con Playwright**.
- El agente lee la página como un **snapshot del árbol de accesibilidad**, no como píxeles. Así ve roles y nombres accesibles, los mismos que usamos con `getByRole` y `getByLabel`.
- Usa transporte stdio por defecto. Con `--port` expone HTTP/SSE.
- Las capacidades opcionales se activan con `--caps`: `vision`, `pdf`, `devtools`, `network`, `storage`, `testing` y `config`. La lista completa sale de un resumen del README. **A VERIFICAR**

### Qué NO reemplaza del runner (`npx playwright test`)

| El runner `@playwright/test` hace… | Playwright MCP… |
|---|---|
| Ejecuta los specs versionados (`tests/pago.spec.ts`) de forma repetible | No ejecuta specs. Cada sesión es interactiva y no determinista, porque depende del modelo |
| Corre assertions con auto-wait (`expect(...).toBeVisible()`) y da verde o rojo | No da veredicto de pass/fail. El agente "mira" y opina |
| Paraleliza en chromium, firefox y webkit (`playwright.config.ts`) | Usa un navegador y un perfil por sesión |
| Genera el reporte HTML, con retries y traces en el primer retry | No genera reporte de suite. Tiene traces y videos solo con `--caps=devtools` |
| Se integra con CI y es la evidencia de la clase (`AGENTS.md`: "Corré npx playwright test") | No sirve como evidencia de regresión |

En resumen: MCP sirve para **explorar la UI y descubrir locators**. El runner es lo que **verifica**. El README dice además que, para agentes de código, conviene más **Playwright CLI con skills** que MCP, porque gasta menos tokens.

## 5. Herramientas (las que expone la instalación actual)

Estas son las herramientas que Claude Code tiene disponibles en esta sesión con el prefijo `mcp__playwright__`. Coinciden con el core que documenta el README.

- **Navegación:** `browser_navigate`, `browser_navigate_back`, `browser_tabs`, `browser_close`, `browser_resize`, `browser_wait_for`
- **Interacción:** `browser_click`, `browser_type`, `browser_fill_form`, `browser_select_option`, `browser_press_key`, `browser_hover`, `browser_drag`, `browser_drop`, `browser_handle_dialog`
- **Inspección:** `browser_snapshot`, `browser_find`, `browser_take_screenshot`, `browser_console_messages`, `browser_network_requests`, `browser_network_request`
- **Emulación:** `browser_emulate_media`
- **Sensibles** (ver el riesgo 1):
  - `browser_evaluate` ejecuta JavaScript en la página.
  - `browser_run_code_unsafe` ejecuta código arbitrario en el proceso del servidor Playwright. El README lo describe como equivalente a RCE. **A VERIFICAR**: lo afirma un resumen del README y no lo confirmé en el texto literal.
  - `browser_file_upload` sube archivos locales al sitio.

No están activas las capacidades `network` (mock de requests), `storage` (cookies y localStorage), `devtools`, `pdf` ni `vision`.

## 6. Qué toca: archivos, red, sesión y comandos

| Área | Comportamiento según el README | Para nuestra instalación |
|---|---|---|
| **Comando** | `npx @playwright/mcp@latest`. Ejecuta código bajado de npm en cada arranque, sin lockfile | Sin versión fija: es un riesgo de supply chain. Ver la mitigación 1 |
| **Scope** | — | `--scope user`: está activo en **todos** los proyectos del usuario, no solo en MiniModa |
| **Sesión / perfil** | Perfil persistente por defecto en `%USERPROFILE%\AppData\Local\ms-playwright\mcp-{channel}-{hash}`, que guarda cookies y logins. El README se contradice: la tabla de CLI dice que, sin `--user-data-dir`, usa un directorio temporal. `--isolated` mantiene el perfil en memoria. `--extension` se conecta a tu Chrome/Edge real | Default **A VERIFICAR**. Si es persistente, la sesión de la demo (y cualquier login hecho a mano) queda en disco entre corridas |
| **Archivos** | Por defecto solo accede a las raíces del workspace, y `file://` está bloqueado salvo con `--allow-unrestricted-file-access`. Las capturas sin nombre van a `--output-dir`, cuyo default no está documentado: **A VERIFICAR**. Las capturas con nombre se guardan relativas al workspace | Puede escribir capturas dentro del repo: revisar `git status` antes de un commit |
| **Red** | Por defecto el navegador puede pedir **cualquier origen**. `--allowed-origins` y `--blocked-origins` existen, pero el README dice que "no son un límite de seguridad" y que no afectan redirects. Con `--port`, `--host` usa localhost por defecto y `--allowed-hosts` limita a loopback | Lo usamos por stdio, sin puerto abierto. **A VERIFICAR** con `claude mcp get playwright` |
| **Consola / red de la página** | `browser_console_messages` y `browser_network_requests` exponen al agente lo que ve el navegador | Con datos sintéticos (`4111111111111111`) no hay datos sensibles. Con datos reales sí los habría |

## 7. Tres beneficios para el checkout de demo

1. **Locators reales en vez de inventados.** El snapshot de accesibilidad devuelve los roles y nombres que exige `tests/AGENTS.md`: `getByRole('status')`, `getByLabel('CVV')`, la región `'2. Pago'`. Así evitamos los "A VERIFICAR" por falta de evidencia.
2. **Descubrir comportamientos que rompen los tests.** El hallazgo del Paso 4 de esta clase, "el carrito vive en memoria y `page.goto('/checkout')` lo vacía" (comentado en `tests/pago.spec.ts:25`), es justo lo que una sesión exploratoria hace visible antes de escribir el spec.
3. **Diagnóstico rápido de fallos.** Cuando un spec falla, el agente puede reproducir el flujo, leer la consola, las requests y los dos `role="status"`, y proponer la corrección. Después la confirma el runner.

## 8. Tres riesgos

1. **Ejecución de código y archivos.** `browser_run_code_unsafe`, `browser_evaluate` y `browser_file_upload` están activas por defecto. Un prompt injection en una página visitada podría inducir al agente a ejecutar código o subir archivos del workspace.
2. **Supply chain y deriva de versión.** `@latest` es pre-1.0, viene sin versión fija y tiene scope de usuario. Una versión nueva puede cambiar herramientas o defaults, como el perfil o los permisos, sin que nos enteremos, y afecta a todos los proyectos.
3. **Sesión y red sin límites.** Si el perfil es persistente, guarda cookies y logins entre sesiones. La red está abierta a cualquier origen por defecto: el agente puede navegar fuera de la demo permitida, incluso a producción u otros sitios, y `--allowed-origins` no es una barrera real.

## 9. Mitigaciones

| Riesgo | Mitigación |
|---|---|
| 1 | Negar en los permisos de Claude Code `mcp__playwright__browser_run_code_unsafe` y `mcp__playwright__browser_file_upload`, y pedir aprobación para `browser_evaluate`. No habilitar `--caps` que no usemos. Solo datos sintéticos (ya es regla del repo) |
| 2 | Fijar la versión: `npx @playwright/mcp@0.0.86`, o la que confirmemos con `npm view`. Revisar las release notes antes de subirla. Evaluar pasar a `--scope project` (o `local`) solo para MiniModa |
| 3 | Agregar `--isolated` (perfil en memoria) y `--allowed-origins https://minimoda-navy.vercel.app` como guía, aunque no es un límite. Mantener stdio, sin `--port`. Nunca usar `--extension` contra el Chrome personal |
| General | Todo hallazgo de MCP se convierte en spec y se verifica con `npx playwright test`. MCP no cuenta como evidencia |

Comando sugerido para reconfigurar. No lo ejecuté; lo tiene que correr y aprobar el usuario, y la versión es **A VERIFICAR**:

```
claude mcp remove --scope user playwright
claude mcp add --scope project playwright -- npx @playwright/mcp@0.0.86 --isolated --allowed-origins https://minimoda-navy.vercel.app
```

## 10. Decisión

**Mantenerlo, sin instalar nada nuevo, pero endurecer la configuración antes de seguir usándolo.**

- **No se instala de nuevo.** Ya está instalado desde la clase 2 y no hace falta agregar dependencias al `package.json`: el runner `@playwright/test` ya está en `devDependencies`.
- **Seguir usándolo para exploración.** El beneficio para el checkout es concreto: locators observados y hallazgos como el del carrito en memoria. La fuente es oficial (Microsoft, Apache-2.0), con autor en npm **A VERIFICAR**.
- **Pero no tal como está.** La configuración actual (`@latest`, `--scope user`, sin `--isolated`, con `browser_run_code_unsafe` disponible) no cumple el espíritu de `AGENTS.md`: trabajar solo con la demo y no usar producción. Por eso aplicaría las mitigaciones de la sección 9 antes de la próxima sesión.
- **No reemplaza al runner.** La verificación sigue siendo `npx playwright test`. El propio README sugiere evaluar Playwright CLI con skills como alternativa más eficiente para agentes de código: queda como pendiente.

## Qué se corrió y qué no se verificó

- **Corrido:**
  - Lectura del README y de Releases del repo oficial con WebFetch.
  - Lectura de `playwright.config.ts`, `package.json`, `tests/pago.spec.ts` y `.claude/settings.json`.
  - Revisión de las herramientas `mcp__playwright__*` expuestas en esta sesión.
- **No corrido:**
  - `claude mcp get playwright`: el hook `PreToolUse` del repo bloquea la terminal del agente.
  - La página de npm: HTTP 403.
  - El archivo LICENSE.
  - La versión efectiva instalada y el default del perfil.
  - Instalaciones, cambios de configuración y commits: ninguno, como se pidió.
- **Uso previo de MCP en la demo:** en esta conversación no invoqué herramientas de Playwright MCP. El uso anterior que mencionás no está en este contexto, así que los beneficios se basan en lo que ya está documentado en `tests/pago.spec.ts`. En el Paso 4, en otra sesión, sí se usó Playwright MCP para confirmar en la demo los nombres de los campos y el comportamiento del carrito (evidencia en las capturas del Paso 4).
