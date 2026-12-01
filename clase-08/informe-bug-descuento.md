# Clase 8 · Informe de bug · El cupón MODA15 descuenta de más

**Entorno:** [página de práctica de MiniModa](https://simonethg.github.io/minimoda-test/practicas/clase-08/kit/), dataset v1
**Fecha:** 30 de noviembre de 2026
**Defecto en Qase:** proyecto MiniModa › Defects › «MODA15 descuenta $525 de más en pedidos con envío de la versión 2.4.0 (16 pedidos)» · severidad Major
**Capturas:** carpeta [`evidencias/`](evidencias/). El defecto en Qase, de arriba hacia abajo: `qase-defecto.png`, `qase-defecto2.png`, `qase-defecto3.png` y `qase-defecto4.png` (esta última muestra las 3 capturas adjuntas).

## 1. Síntoma

Finanzas avisa que en noviembre el cupón **MODA15** descontó de más.

## 2. Regla (oráculo)

**Regla 1:** el descuento del cupón es un porcentaje **del subtotal**. El envío no tiene descuento. MODA15 = 15 % del subtotal.

## 3. Hipótesis

**Hipótesis inicial:** en algunos pedidos el descuento se calculó sobre algo más que el subtotal.

**Hipótesis que puse a prueba**, después de ver el patrón de la consulta 1:

- **H1:** el error depende del canal (app).
- **H2:** el error aparece en la versión 2.4.0 cuando el pedido tiene envío.

## 4. Consultas

**Consulta 1:** pedidos con MODA15 cuyo descuento no es el 15 % del subtotal.

```sql
SELECT id, canal, version, subtotal, envio, descuento,
  ROUND(subtotal * 0.15) AS esperado,
  descuento - ROUND(subtotal * 0.15) AS diferencia
FROM pedidos
WHERE cupon = 'MODA15'
  AND descuento <> ROUND(subtotal * 0.15);
```

**Consulta 2:** todos los pedidos con MODA15, agrupados por versión, canal y envío.

```sql
SELECT version, canal, envio > 0 AS con_envio,
  COUNT(*) AS pedidos,
  SUM(descuento <> ROUND(subtotal * 0.15)) AS con_error
FROM pedidos
WHERE cupon = 'MODA15'
GROUP BY version, canal, con_envio;
```

## 5. Resultado

**Consulta 1:** 16 filas. En todas, `diferencia` = **525**, `envio` = **3500** y `version` = **2.4.0**. El canal está mezclado: 11 de app y 5 de web. Evidencia: `r2a-descuento-mal-1.png` y `r2a-descuento-mal-2.png`.

Ejemplo (3 de las 16 filas):

| id | canal | version | subtotal | envio | descuento | esperado | diferencia |
|---|---|---|---|---|---|---|---|
| 1074 | web | 2.4.0 | 38000 | 3500 | 6225 | 5700 | 525 |
| 1082 | app | 2.4.0 | 27000 | 3500 | 4575 | 4050 | 525 |
| 1148 | app | 2.4.0 | 8500 | 3500 | 1800 | 1275 | 525 |

**Consulta 2:** 8 filas. Evidencia: `r2b-error-por-version-y-envio.png`.

| version | canal | con_envio | pedidos | con_error |
|---|---|---|---|---|
| 2.3.1 | app | 0 | 3 | 0 |
| 2.3.1 | app | 1 | 6 | 0 |
| 2.3.1 | web | 0 | 2 | 0 |
| 2.3.1 | web | 1 | 7 | 0 |
| 2.4.0 | app | 0 | 8 | 0 |
| **2.4.0** | **app** | **1** | **11** | **11** |
| 2.4.0 | web | 0 | 2 | 0 |
| **2.4.0** | **web** | **1** | **5** | **5** |

## 6. Conclusión

**Lo que prueban las consultas:**

- El error aparece **solo** en los pedidos de la **versión 2.4.0 con envío**: fallan 16 de 16. En los otros 28 pedidos con MODA15 no falla ninguno.
- **H1 se descarta:** la web también falla (5 de 5), y la app sin envío no falla (0 de 8).
- **H2 queda en pie.**
- La diferencia es siempre **$525**, que es exactamente el 15 % del envío de $3.500. En total: 16 × $525 = **$8.400** descontados de más.

**Lo que es suposición (no lo prueban las consultas):** que la versión 2.4.0 calcula el descuento sobre subtotal + envío en lugar de solo sobre el subtotal. Es la explicación más probable, pero la causa en el código la tiene que confirmar el equipo de desarrollo.

**Falta confirmar con el equipo:** la causa en el código de la 2.4.0, si afecta también a otros cupones (no lo probé) y si hay que devolver o ajustar los pedidos ya cobrados.

---

## Otros hallazgos de la práctica (no reportados como defecto)

| Hallazgo | Regla | Consulta | Evidencia |
|---|---|---|---|
| La Campera Puffer Rosa tiene stock −3: se vendieron 15 unidades pagadas con un stock inicial de 12. Se pasó en el pedido 1115, y los 3 pedidos que lo pasaron (1115, 1116 y 1117) se hicieron en 3 segundos, el 14/11 entre las 23:15:02 y las 23:15:05 (UTC). | 5 | Reto 1, pregunta 5, y reto 3 | `r1-p5-stock-negativo.png`, `r3-ventas-campera.png` |
| El pago PAY-7F3K9Q aparece en 2 pedidos pagados. | 4 | Reto 1, pregunta 10 | `r1-p10-pago-duplicado.png` |
