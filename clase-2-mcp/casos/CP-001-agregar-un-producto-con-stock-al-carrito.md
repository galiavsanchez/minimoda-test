---
id: CP-001
titulo: "Agregar un producto con stock al carrito"
requisito: "Carrito de compras - Agregar producto con stock disponible (MiniModa)"
prioridad: alta
fecha: 2026-11-01
---

# CP-001 — Agregar un producto con stock al carrito

**Requisito:** Carrito de compras - Agregar producto con stock disponible (MiniModa)
**Prioridad:** alta
**Fecha de creación:** 2026-11-01

## Pasos

1. Abrir https://minimoda-navy.vercel.app/ en el navegador
2. Verificar que el carrito esté vacío: el ícono del encabezado "Carrito, 0 productos" muestra el contador en "0"
3. En la sección "Destacados", hacer clic en el producto "Remera Dino Aventurero" (abre /producto/4)
4. Verificar en la ficha la variante "Color: Verde · Talla: 4", el precio "$ 9.800" y Stock mayor a 0 (el producto tiene una única variante, no hay selector de color ni de talle)
5. Hacer clic en el botón "Agregar al carrito"
6. Hacer clic en el enlace "Ver carrito" y revisar su contenido

## Datos de prueba

Sitio: https://minimoda-navy.vercel.app/ — Producto: Remera Dino Aventurero (/producto/4) — Variante: Color Verde, Talla 4 — Precio: $ 9.800 (precio anterior $ 12.300, "20% menos") — Stock mayor a 0 — Cantidad: 1 — Estado inicial: carrito vacío

## Resultado esperado

La Remera Dino Aventurero (Color: Verde · Talla: 4) se agrega al carrito sin errores; el ícono del encabezado pasa a "Carrito, 1 producto" con el contador en "1". En la página "Carrito" ("Revisá las prendas antes de finalizar la compra.") el encabezado muestra "Carrito 1" y aparece la línea "Remera Dino Aventurero" con cantidad "1" y precio "$ 9.800"; el "Total" es "$ 9.800" y se muestra el botón "Finalizar compra".
