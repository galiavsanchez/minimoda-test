# Casos de prueba · Checkout MiniModa

Demo: https://minimoda-navy.vercel.app/checkout
Precondición de ambos casos: carrito con al menos un producto con stock.
Cómo se arma: abrir /producto/4 (Remera Dino Aventurero), clic en "Agregar al carrito" e ir a /checkout con el link "Checkout" del menú, sin recargar la página (el carrito se vacía al recargar).
Datos sintéticos: Nombre "Usuario Prueba", Dirección "Calle Falsa 123", Email "usuario.qa@ejemplo.com", País de envío "Argentina", Número de tarjeta "4111111111111111", Vencimiento "12/30".

Secciones observadas: "1. Datos y envío" (Nombre, Dirección, Email, País de envío), "2. Pago" (Número de tarjeta, Vencimiento (MM/AA), CVV), "3. Confirmación" (botón "Confirmar compra").
Los nombres accesibles exactos de los campos se confirman en la UI antes de escribir locators.

| ID | Entrada | Esperado (confirmado en UI) |
|---|---|---|
| PAGO-01 | Compra con datos sintéticos válidos y CVV "123"; clic en "Confirmar compra" | Caja de estado con "✅ Compra confirmada. Orden MM-" seguido de un número que cambia en cada compra, "Envío a Argentina" y "Te enviamos un email de confirmación (ver Bandeja)." |
| PAGO-02 | Mismos datos con CVV "12"; clic en "Confirmar compra" | Mensaje general "Revisá los campos marcados." y en el campo CVV "El CVV debe tener 3 o 4 dígitos."; la compra no se confirma y seguís en el checkout |
