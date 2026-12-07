# Clase 6 · Informe de pruebas de API y de carga

**API:** MiniModa API 1.0.0 · modo con-defectos · http://localhost:4000
**Herramientas:** Postman + Newman 6.2.2 · k6 v2.4.0 · IA usada: Claude

## 1. Casos

El resultado esperado sale solo del contrato (`http://localhost:4000/openapi.json`), no de lo que responde la API.

| id | tipo | solicitud | esperado (contrato) | cita del contrato | obtenido | ¿pasa? |
|---|---|---|---|---|---|---|
| C1 | negativo | `POST /carritos/{{carritoId}}/items` con `{"productoId": 4, "cantidad": 0}` | 400 con esquema `Error` (`codigo`, `mensaje`, `detalles`) | `components.schemas.NuevoItem.properties.cantidad.minimum: 1` · `paths./carritos/{carritoId}/items.post.responses.400` | 201 con el carrito (aceptó `cantidad: 0`, no devolvió Error) | No |
| C2 | negativo | `POST /pedidos` con `{"carritoId": "{{carritoId}}", "email": "ana@", "tarjeta": "4111111111111111"}` | 400 con esquema `Error` | `components.schemas.NuevoPedido.properties.email.format: email` · `paths./pedidos.post.responses.400` | 500 con `{"mensaje": "Error interno."}` (sin `codigo` ni `detalles`) | No |
| C3 | valor límite | `GET /productos?max={{precioBorde}}` (precio exacto de un producto, tomado antes de `GET /productos`) | 200 y el producto con ese precio aparece en `productos` (max es «inclusive») | `paths./productos.get.parameters[max].description`: «Precio máximo, inclusive: devuelve los productos con precio menor o igual a `max`» | 200 pero `productos` vacío con `max=5600` (el producto 3 cuesta 5600 y no aparece) | No |
| C4 | secuencia | `POST /carritos` → `POST /carritos/{{carritoId}}/items` con `{"productoId": 4, "cantidad": 2}` → `GET /carritos/{{carritoId}}` | 200; `items` tiene el producto 4 con `cantidad` 2 y `precioUnitario` de tipo número | `paths./carritos/{carritoId}.get.responses.200` · `components.schemas.ItemCarrito.properties.precioUnitario.type: number` | 200 y el item 4 con cantidad 2, pero `precioUnitario` llega como texto (`"9800"`) | No |
| C5 | idempotencia | carrito con `{"productoId": 3, "cantidad": 1}` → `POST /pedidos` con `{"carritoId": "{{carritoId}}", "email": "ana@ejemplo.com", "tarjeta": "4111111111111111"}` y `Idempotency-Key: clase6-001`, dos veces igual | 201 las dos veces, mismo `id` de pedido; la segunda con `Idempotent-Replayed: true` | `paths./pedidos.post.description` · `paths./pedidos.post.responses.201.headers.Idempotent-Replayed` | 201 las dos veces, mismo `id` y `Idempotent-Replayed: true` en el reintento | Sí |
| C6 | formato de error | `GET /productos?pagina=0` | 400; cuerpo con `codigo` (string), `mensaje` (string) y `detalles` (array de string) | `paths./productos.get.parameters[pagina].schema.minimum: 1` · `paths./productos.get.responses.400` · `components.schemas.Error` | 400 con `codigo`, `mensaje` y `detalles` (array de string) | Sí |

## 2. Resultados de la colección
Comando: `newman run coleccion.json -e local.json --color off` (desde `clase-06/coleccion`) · Resultado: **20 de 26 aserciones pasaron** (6 fallaron), 17 solicitudes, 0 errores de conexión · Salida: resultados/coleccion.txt

Fallaron C1, C2, C3 y C4 (diferencias con el contrato). Pasaron C5, C6 y la búsqueda.

## 3. Issues
- [#5](https://github.com/galiavsanchez/minimoda-test/issues/5) · POST /pedidos devuelve 500 «Error interno» cuando el email no es válido · etiqueta api · severidad propuesta Alta (caso C2)
- [#6](https://github.com/galiavsanchez/minimoda-test/issues/6) · POST /carritos/{id}/items acepta cantidad 0 y responde 201 · etiqueta api · severidad propuesta Media (caso C1)
- [#7](https://github.com/galiavsanchez/minimoda-test/issues/7) · GET /productos/buscar supera p95 < 300 ms con 20 usuarios (p95 = 412 ms) · etiqueta performance · severidad propuesta Media (umbral de carga)

Otras diferencias con el contrato, sin issue: C3 (`max` no incluye el precio igual al borde) y C4 (`precioUnitario` llega como texto).

## 4. Preguntas para el equipo
- `GET /productos`: el parámetro `limite` no tiene máximo en el contrato. ¿Hay un tope de elementos por página?
- Esquema `Error`: el contrato define que `mensaje` es un texto, pero no qué texto corresponde a cada error. ¿Hay mensajes acordados?
- `POST /pedidos`: `Idempotency-Key` tiene `maxLength: 100`, pero el contrato no dice qué código devuelve si la clave es más larga.

## 5. Carga y conclusión
**Perfil:**

| Campo | Valor |
|---|---|
| Endpoint | `GET /productos/buscar` (parámetro `q=remera`) |
| Rampa | de 0 a N usuarios en 10 s |
| Sostenido | 30 s |
| Bajada | 5 s |
| Pausa entre acciones | 1 s |
| Usuarios | 1, 5 y 20 VU |
| Objetivo | `p(95) < 300 ms` y menos de 1 % de errores (el contrato pide p95 < 300 ms con 20 usuarios: `paths./productos/buscar.get.description`) |
| Entorno | k6 y la API en la misma compu, `http://localhost:4000` |

Antes de cargar: la colección confirmó que `GET /productos/buscar?q=remera` responde 200 en `http://localhost:4000` (ver `resultados/coleccion.txt`).

Fuente de cada número: líneas `http_req_duration` (p90 y p95), `http_req_failed` (tasa de error) y `http_reqs` (solicitudes por segundo) de `k6/resultados/resumen-*-vu.txt`. Reporte HTML de 20 VU: `k6/resultados/reporte-20-vu.html`.

| corrida | p90 | p95 | tasa de error | solicitudes por segundo | umbrales |
|---|---|---|---|---|---|
| 1 VU | 61.03 ms | 63.33 ms | 0.00 % (0 de 43) | 0.95 | ✓ p95 · ✓ errores |
| 5 VU (línea base) | 55.96 ms | 60.78 ms | 0.00 % (0 de 185) | 4.03 | ✓ p95 · ✓ errores |
| 20 VU | 406.78 ms | 411.91 ms | 0.00 % (0 de 577) | 12.54 | ✗ p95 (411.91 > 300) · ✓ errores |

**Conclusión:** con 1 VU el p95 fue 63 ms y con 5 VU (línea base) 61 ms, ambos dentro del objetivo. Con 20 VU, la carga esperada según el contrato, el p95 subió a 412 ms, por encima del umbral de 300 ms. La tasa de error fue 0 % en las tres corridas: la búsqueda responde bien, pero no a tiempo con 20 usuarios.

**Hipótesis para seguir:**
1. La API se vuelve lenta cuando recibe muchas búsquedas por segundo. Prueba: correr con 8, 10, 12 y 15 VU y ver en qué escalón se dispara el p95.
2. k6 y la API compiten por la misma compu. Prueba: medir el uso de CPU durante la corrida, o correr k6 desde otra máquina contra la misma API.

**Límites:** k6 y la API corrieron en la misma compu, así que el resultado sirve para comparar entre corridas, no para predecir producción. Tampoco dice dónde está el límite exacto entre 5 y 20 VU: para eso haría falta una prueba con escalones intermedios.
