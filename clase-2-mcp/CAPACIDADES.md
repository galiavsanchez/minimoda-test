# Capacidades: Clase 2 – MCP

## Herramienta

Hice la práctica con **Claude Code** en lugar de Codex.

## Playwright MCP

Abrió MiniModa, eligió la **Remera Dino Aventurero** (tenía stock), la agregó al carrito, sacó capturas y contó el recorrido.

- Tiempo del agente: **48 s**

## MCP casos

Tiene las herramientas `crear_caso_prueba` y `listar_casos`. Creó el caso **CP-001** y lo listó.

- Tiempo del agente: **15 s**
- Crear el MCP: **1 min 38 s** (sin contar el tiempo de mis aprobaciones)

## Comparación de tiempos

> Los tiempos a mano son **medidos**.

| Tarea | A mano (medido) | Agente | Ahorro |
|---|---|---|---|
| Recorrer la tienda y agregar el producto | 1 min 36 s | 48 s | 48 s |
| Escribir el caso de prueba | 1 min 16 s | 15 s | 1 min 01 s |
| **Total** | **2 min 52 s** | **1 min 03 s** | **1 min 49 s** |

Si se suma el tiempo de crear el MCP (1 min 38 s), el agente tarda 2 min 41 s en total y el ahorro en esta primera vez baja a 11 s. Ese tiempo se invierte una sola vez: en los usos siguientes el MCP ya está creado.

## Hallazgos de QA

- **El carrito no muestra la variante del producto.** Al agregar la Remera Dino Aventurero (Color: Verde · Talla: 4), la línea del carrito muestra solo el nombre, la cantidad y el precio ($ 9.800), sin color ni talle. Si el producto tuviera más de una variante, no se podría saber cuál se agregó. Lo encontré al revisar la página con Playwright para ajustar el CP-001.

## Correcciones mías

- CP-001: lo actualicé con datos reales usando Playwright (Remera Dino Aventurero, $ 9.800, variante única Color: Verde · Talla: 4, botón "Agregar al carrito"). Saqué el "si aplica" del resultado esperado y cambié "Stock: 18" por "Stock mayor a 0", porque el stock puede variar y el caso fallaría sin que haya un error real.
- CP-002 (caso negativo, creado con mi MCP): el agente proponía exigir el carrito en 0 productos y verificar también el listado de la tienda. Lo corregí para que: no dependa de que el carrito esté vacío (se anota el contador y se verifica que no cambie), se centre en la ficha del producto, abra el carrito desde el ícono del encabezado y el resultado esperado diga que el Enterito de Algodón Nubes no aparece en el carrito.

## Límites

- Como no abrió la tienda para crear el caso, escribió pasos genéricos. Hay que revisar el caso o pedirle que use Playwright para ajustarlo a la página real.
- Necesité reiniciar Claude Code para que cargara los MCP nuevos.
