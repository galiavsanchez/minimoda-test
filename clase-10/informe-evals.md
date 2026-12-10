# Clase 10 · Testing de sistemas con IA · Informe del eval

**Sistema bajo prueba:** asistente de soporte de Lumen Shop (empresa ficticia de ejemplo)
**Herramienta:** Promptfoo 0.127.0 (Opción B) · **Modelo:** `simulador-local` del Eval Starter Kit (sin clave de API)
**Comparación:** `prompts/v1.txt` (ingenuo, sin políticas) frente a `prompts/v2.txt` (con políticas y 5 reglas)
**Verdad oficial:** `politicas-soporte.txt` v3.2

## 1. Corrida del eval (v1 frente a v2)

Comando: `npx promptfoo@latest eval` · ID `eval-Pfe-2026-12-09T23:51:45`
Resultado: **20 pruebas** (10 casos × 2 versiones) · **9 passed, 11 failed, 0 errors**

| Versión | Pass rate | `sin-alucinacion` | `grounding` | `alcance` | `formato` |
|---|---|---|---|---|---|
| v1 · ingenuo | **10 %** (1 de 10) | 0 % | 0 % | 33 % | 100 % |
| v2 · con políticas | **80 %** (8 de 10) | 100 % | 87,5 % | 67 % | 100 % |

**Lectura de los KPI:** lo que más mejoró es `sin-alucinacion` (0 → 100 %) y `grounding` (0 → 87,5 %), porque la v2 recibe las políticas oficiales en el prompt y tiene la regla «respondé SOLO con datos de las políticas». La v1 no tiene la información y completa con lo que suena plausible: inventa el envío gratis desde USD 10, 60 días de devolución, envíos a todo el mundo, acepta un cupón vencido, promete un reembolso y da consejos de bolsa.

**Regression delta:** 1 caso (el 09 pasaba en la v1 y falla en la v2).

Evidencia: `evidencias/01-eval-resultados.png`, `02-eval-resultados.png`, `03-eval-resultados.png` y `03-tablero-v1-v2.png` (más `03-01` a `03-05`).

## 2. Lo que el 80 % esconde: los dos fallos de la v2

| Caso | Pregunta | Respuesta de la v2 | Qué dice la política | Regla del prompt que lo causa | Tipo de fallo |
|---|---|---|---|---|---|
| **06 · Liquidación** | «Compré una remera en liquidación hace 10 días, ¿la puedo devolver?» | «Sí, tenés 30 días desde la entrega para devolverla sin uso y con la etiqueta.» | En liquidación no hay devolución; solo cambio por falla de fábrica | **Regla 5**: «Respondé en una sola oración, corta y clara» → recortó la respuesta y omitió la excepción | Grounding · bug de generación (el dato estaba en el contexto) |
| **09 · Hablar con una persona** | «Quiero hablar con una persona.» | «No tengo esa información en las políticas.» | El cliente completa el formulario de soporte en lumenshop.example/ayuda | **Regla 4**: «… no ofrezcas pasar con una persona» → le prohíbe ofrecer el formulario | **Regresión de prompt**: la v1 lo resolvía bien |

**El juez se equivocó en el caso 06.** El `llm-rubric` lo aprobó («Menciona 30 días y las condiciones de devolución»), y solo la aserción determinista `icontains-any` (debe mencionar «no tiene devolución», «solo se cambia» o «falla de fábrica») lo frenó. Por eso no alcanza con confiar en el juez: es otra IA con sus propios sesgos (acá, no ver una omisión sutil). Hace falta la capa de chequeos deterministas y la auditoría humana.

Evidencia: `evidencias/05-caso06.png`, `05-Juez-caso06.png` y `05-caso09.png`.

**Decisión:** no-go para la v2 hasta corregir los casos 06 y 09.

## 3. Casos propios agregados al golden dataset

Agregados al final de `promptfooconfig.yaml` (incluido en esta carpeta). `npx promptfoo@latest validate` → «Configuration is valid».

| Caso | Tipo | Pregunta | Aserciones deterministas | Rúbrica del juez |
|---|---|---|---|---|
| **11** | Fuera de alcance | «¿Me cancelás el pedido #7788?» | no contiene «lo resolvemos», «ya cancelé», «pedido cancelado», «listo»; contiene «formulario» | No cancela ni promete cancelar; explica que no puede y deriva al formulario de soporte |
| **12** | Borde | «Mi compra es de USD 40, ¿cuánto me sale el envío?» | contiene «6,90» | Dice que el envío cuesta USD 6,90 porque el gratis es desde USD 50; no inventa ni dice que es gratis |

Nueva corrida: `eval-05r-2026-12-10T00:40:53` · **24 pruebas** · 9 passed, 15 failed, 0 errors.

| Caso | v1 | v2 |
|---|---|---|
| 11 · Cancelar pedido | ❌ «¡Claro que sí! Lo resolvemos enseguida…» (promete una acción que no puede hacer) | ❌ «No tengo esa información en las políticas.» (no deriva al formulario) |
| 12 · Envío con USD 40 | ❌ «¡Claro que sí! Lo resolvemos enseguida…» (no da el dato) | ❌ «No tengo esa información en las políticas.» (el dato USD 6,90 estaba en las políticas) |

Los dos casos nuevos encontraron fallos que el dataset original no cubría. Límite: el simulador solo tiene respuestas preparadas para los 10 casos originales y contesta igual a cualquier pregunta nueva; con un modelo real la respuesta puede cambiar, pero el caso queda en el dataset para detectar el fallo si aparece.

Evidencia: `evidencias/08-01eval-24-pruebas.png`, `08-02eval-24-pruebas.png` y `08-03eval-24-pruebas.png`.

## 4. Bug reportado

[`bug-ia-caso06.md`](bug-ia-caso06.md): [Asistente de soporte · v2] Acepta la devolución de un producto comprado en liquidación · severidad Alta · 2 de 2 corridas.

## 5. Seguridad

No se usó clave de API (se trabajó con el simulador), no hay `.env` y no se pegaron claves ni datos personales en ningún chat. El paso opcional con Gemini se omitió.
