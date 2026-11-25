---
id: CP-002
titulo: "Intentar agregar al carrito un producto sin stock"
requisito: "Carrito de compras - No permitir agregar productos sin stock (MiniModa)"
prioridad: alta
fecha: 2026-11-25
---

# CP-002 — Intentar agregar al carrito un producto sin stock

**Requisito:** Carrito de compras - No permitir agregar productos sin stock (MiniModa)
**Prioridad:** alta
**Fecha de creación:** 2026-11-25

## Pasos

1. Abrir https://minimoda-navy.vercel.app/tienda en el navegador
2. Anotar cuántos productos muestra el ícono del carrito en el encabezado
3. Hacer clic en "Enterito de Algodón Nubes" para abrir su ficha (/producto/2)
4. Verificar que la ficha muestra "Sin stock" y el botón "Sin stock" deshabilitado
5. Intentar hacer clic en el botón "Sin stock"
6. Abrir el carrito desde el ícono del encabezado y revisar su contenido

## Datos de prueba

Sitio: https://minimoda-navy.vercel.app/ — Producto: Enterito de Algodón Nubes (/producto/2) — Categoría: Bebé (0-2) — Variante: Color Rosa, Talla 12M — Precio: $ 12.000 — Stock: 0 (la página muestra "Sin stock") — Estado inicial: no hace falta que el carrito esté vacío

## Resultado esperado

El producto Enterito de Algodón Nubes no se puede agregar al carrito: en la ficha no aparece el botón "Agregar al carrito", sino el botón "Sin stock" deshabilitado, y al intentar hacer clic no pasa nada. El contador del carrito en el encabezado no cambia y el Enterito de Algodón Nubes no aparece en el carrito.
