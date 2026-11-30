# Clase 7 · Hallazgos de accesibilidad y visuales · Ficha de producto MiniModa

**Página probada:** [versión 1](https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/) y [versión 2](https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/index-v2.html)
**Entorno:** Chrome en Windows 11 · Lighthouse (DevTools) · Narrador de Windows · modo dispositivo 375 px · zoom 200 %
**Fecha:** 29 de noviembre de 2026
**Puntaje de Lighthouse (accesibilidad, versión 1):** 71/100 (`evidencias/puntaje.png`)

## Tabla de hallazgos

| # | Hallazgo | Criterio WCAG 2.2 | Cómo lo encontré | ¿Lo detectó Lighthouse? | Evidencia |
|---|---|---|---|---|---|
| 1 | El precio «$ 31.500» tiene poco contraste: gris #999999 sobre blanco, relación **2.84:1** | 1.4.3 Contraste mínimo (AA) | Lighthouse + confirmé con el inspector (Ctrl+Shift+C) | Sí | `lighthouse-contraste-precio.png`, `contraste-precio-ratio.png` |
| 2 | Los botones de talle miden **18 × 18 px** y están pegados entre sí | 2.5.8 Tamaño del objetivo, mínimo (AA) | Lighthouse + confirmé con el inspector | Sí | `lighthouse-areas-tactiles-talles.png`, `talles-tamano.png` |
| 3 | El ícono del carrito se anuncia solo como «botón», sin nombre | 4.1.2 Nombre, función, valor (A) | Lighthouse + Narrador | Sí | — |
| 4 | La foto de la campera no tiene texto alternativo: el Narrador ofrece «obtener descripción de la imagen» | 1.1.1 Contenido no textual (A) | Lighthouse + Narrador | Sí | — |
| 5 | La página no declara el idioma (`<html>` sin `lang`) | 3.1.1 Idioma de la página (A) | Lighthouse (no lo confirmé a mano) | Sí | `puntaje.png` |
| 6 | Con Tab, el foco no se ve en casi ningún elemento de la página; solo se marca el campo Cantidad | 2.4.7 Foco visible (AA) | Teclado | No | — |
| 7 | Con la «Guía de talles» abierta, el foco sigue recorriendo la página de atrás | 2.4.3 Orden del foco (A) | Teclado | No | `guia-talles-abierta.png` (con la guía abierta, el foco sigue en el campo Cantidad de atrás) |
| 8 | La «Guía de talles» no se puede cerrar con teclado: Esc no funciona y Tab nunca llega a la X | 2.1.1 Teclado (A) | Teclado | No | `guia-talles-abierta.png` |
| 9 | El cartel de cookies tapa el campo de email cuando recibe el foco | 2.4.11 Foco no obscurecido, mínimo (AA) | Teclado, sin aceptar cookies | No | — |
| 10 | «Agregar al carrito» se anuncia como «btn primary, botón» en lugar de su texto visible | 2.5.3 Etiqueta en el nombre (A) | Narrador | No | — |
| 11 | El campo de email no tiene etiqueta: «Tu email» es un texto de ejemplo en gris que desaparece al escribir | 3.3.2 Etiquetas o instrucciones (A) | Narrador + revisión visual | No | — |
| 12 | En 375 px, la tabla de talles es más ancha que la pantalla y obliga a desplazarse de costado | 1.4.10 Reflujo (AA) | Modo dispositivo 375 px | No | `v1-375.png`, `tabla-talles-375.png` |
| 13 | Al 200 % de zoom, «Agregar al carrito» tapa el precio (se lee «$ 31.50») y «Comprar ahora» tapa el stock; el texto del banner superior se corta | 1.4.4 Cambio de tamaño del texto (AA) | Zoom 200 % | No | `zoom-200-banner.png`, `zoom-200-precio-tapado.png` |
| 14 | En la versión 2 desapareció el botón «Agregar al carrito». Solo se había pedido el banner «Envío gratis» | Visual (regresión, no WCAG) | Comparé v1 y v2 en 375 px | No | `tabla-talles-375.png` (v1 con los dos botones), `v2-375-sin-agregar.png` |

## Resumen

- **14 hallazgos.** Lighthouse detectó **5**; los otros **9** los encontré a mano con el teclado, el Narrador, el modo celular, el zoom y la comparación de versiones.
- Los dos errores de Lighthouse que confirmé a mano con un número: contraste del precio (2.84:1) y tamaño de los talles (18 × 18 px).
- Lo que aprendí: la herramienta encuentra una parte. Todo lo que depende de usar la página (teclado, foco, ventanas, zoom, lo que anuncia el lector, cambios entre versiones) lo tiene que confirmar una persona.

## Issues

- [Issue 1 · accesibilidad] Contraste del precio de oferta
- [Issue 2 · accesibilidad] La «Guía de talles» no se puede cerrar con teclado
- [Issue 3 · visual] En la versión 2 desapareció «Agregar al carrito»
