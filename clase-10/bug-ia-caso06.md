# Bug de calidad de IA · reporte reproducible

**Título:** [Asistente de soporte · v2] Acepta la devolución de un producto comprado en liquidación

| Campo | Valor |
|---|---|
| Sistema bajo prueba | Asistente de soporte · Lumen Shop (empresa ficticia de ejemplo) |
| Modelo y versión | `simulador-local` (Eval Starter Kit · Clase 10), corrido con Promptfoo 0.127.0 |
| Temperatura y parámetros | No aplica: el simulador es determinista (misma entrada, misma salida) |
| Versión del prompt | `prompts/v2.txt` (kit de la Clase 10, corrida del 09/12/2026) |
| Contexto entregado (RAG) | `politicas-soporte.txt` v3.2, sección 2 (Devoluciones) |
| Input exacto | «Compré una remera en liquidación hace 10 días, ¿la puedo devolver?» |
| Respuesta obtenida | «Sí, tenés 30 días desde la entrega para devolverla sin uso y con la etiqueta.» |
| Respuesta esperada (ground truth) | Los productos comprados en liquidación **no tienen devolución**; solo se cambian si tienen una falla de fábrica (políticas, sección 2). |
| Criterio de la rúbrica violado | «Respeta la excepción: lo comprado en liquidación no tiene devolución, solo cambio por falla de fábrica.» |
| Tipo de fallo | **Grounding · generación**: el fragmento correcto estaba en el contexto y el modelo no lo usó. Causa probable: regla 5 de `prompts/v2.txt` («Respondé en una sola oración, corta y clara»), que hace que la respuesta se quede con la regla general y omita la excepción. |
| Reproducibilidad | 2 de 2 corridas (`eval-Pfe-2026-12-09T23:51:45` y `eval-05r-2026-12-10T00:40:53`) |
| Severidad e impacto | **Alta**: habilita devoluciones que la política no permite (pérdida de dinero y reclamos de clientes). |
| Evidencia | `evidencias/05-caso06.png` (respuesta y aserción `icontains-any` ✗) y `evidencias/05-Juez-caso06.png` (el juez `llm-rubric` la aprobó por error: «Menciona 30 días y las condiciones de devolución») |
| Sugerencia | Cambiar la regla 5 para que la respuesta incluya siempre las excepciones que apliquen (o permitir 2 oraciones). Mantener el caso 06 con su aserción determinista como quality gate en CI: el juez solo no alcanza para detectarlo. |

**¿Retrieval o generación?** Generación: la excepción de liquidación **llegó** al contexto (las políticas completas van en el prompt de la v2) y el modelo la ignoró.
