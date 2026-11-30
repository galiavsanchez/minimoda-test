# Hallazgos · Práctica clase 4 (checkout MiniModa)

## Hallazgos de la demo
| # | Hallazgo | Impacto | Estado |
|---|---|---|---|
| H1 | El carrito vive en memoria: al recargar la página o entrar a /checkout escribiendo la URL, se vacía | En una tienda real, el cliente perdería su carrito al actualizar. El test navega con el link "Checkout" del menú, sin recargar | A VERIFICAR en el código de la demo |
| H2 | En el carrito, la línea del producto no muestra la variante (color y talle) | Si el requisito pide mostrarla, sería un defecto | A VERIFICAR contra requisitos |
| H3 | Hay dos elementos con role="status": el aviso "Listo, lo sumamos al carrito." y la caja de "Compra confirmada" | Un locator sin filtro falla en modo estricto. Se filtra por texto | Resuelto en el test |

## Ajustes al caso (casos/pago.md)
- El campo de vencimiento se llama "Vencimiento (MM/AA)", no "Vencimiento".
- La precondición "carrito con producto" no estaba definida: se agregó el flujo de /producto/4.
- PAGO-0X pasó a llamarse PAGO-02.
- tests/AGENTS.md: se sumó /producto/4 a la demo permitida.

## Limitaciones / A VERIFICAR
- El test no comprueba que el email de confirmación llegue a la Bandeja (esa página no está autorizada).
- Cada corrida crea 3 órdenes ficticias en la demo, una por navegador.
- Si la sesión de Claude Code arranca en auto mode, el agente edita sin pedir permiso: revisar el modo al abrir cada sesión.
- El hook frena test.skip/test.fixme y comandos de terminal, pero no detecta toBeTruthy(), test.only ni assertions borradas: se revisa en el diff.
