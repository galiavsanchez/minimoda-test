# Checkout MiniModa · Test Run 2

Reporte de métricas de QA del checkout de MiniModa (Clase 9 · Métricas, KPIs y dashboards).

- **Ver interactivo:** [reporte en Data Studio](https://datastudio.google.com/reporting/8ef7a030-3b23-4537-b7bf-48dcc05c6821) (solo lectura)
- **Ver PDF:** [mi-reporte.pdf](mi-reporte.pdf)
- **Datos:** [resultados-largo.csv](resultados-largo.csv) · [defectos.csv](defectos.csv)

## Decisión y preguntas de negocio

**Decisión:** ¿el checkout pasa a producción (go), se posterga (no-go) o se lanza solo un MVP?
**Quién decide:** Product Owner.

| # | Pregunta | KPI | Meta | Resultado | ¿Cumple? |
|---|---|---|---|---|---|
| 1 | ¿Pasan suficientes casos en la Test Run 2? | Pass Rate | ≥ 90 % | 81,25 % (13/16) | No |
| 2 | ¿Se ejecutó y aprobó todo el camino crítico? | Critical Path Coverage | 100 % | 100 % (6/6) | Sí |
| 2 | | Critical Path Approval | 100 % | 66,67 % (4/6) | No |
| 3 | ¿Quedan defectos abiertos que bloqueen? | Open Defects | 0 de severidad alta | 5 abiertos (2 alta, 2 media, 1 baja) | No |
| 4 | ¿Los resultados son estables entre corridas? | Instability | ≤ 10 % | 12,5 % (2/16) | No |

Números validados con un recuento manual de los CSV originales (`resultados-largo.csv` y `defectos.csv`).

## Conclusión y acción

Conclusión y acción: Los resultados de la Test Run 2 muestran que el checkout todavía no está listo para salir a producción. Si bien pasaron 13 de los 16 casos, la tasa de pase alcanza el 81,25 %, por debajo de la meta del 90 %. El camino crítico fue ejecutado en su totalidad pero solo se aprobó el 66,67 % ya que fallaron dos casos clave: la aplicación de un cupón válido y la confirmación del pedido, ambos asociados a defectos de severidad alta, cuando la meta era no tener ninguno. A esto se suma una inestabilidad del 12,5 %, superior al 10 % esperado: el caso de stock insuficiente dejó de funcionar en la segunda corrida mientras que el checkout como invitada pasó tras haber fallado en la primera. Por lo tanto se recomienda postergar el lanzamiento incluso como MVP, porque sin la confirmación del pedido no es posible concretar una venta. Como próximos pasos se propone corregir en primer lugar el error de confirmación y luego el del cupón, volver a ejecutar el camino crítico completo y revisar los dos casos inestables antes de una nueva evaluación.
