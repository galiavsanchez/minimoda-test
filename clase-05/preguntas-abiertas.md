# Preguntas abiertas · Clase 5 · MiniModa

Lo que no pude validar contra la app o que necesita una respuesta del equipo. No lo doy por cerrado: falta evidencia o falta una decisión.

## Necesitan decisión del equipo (están en el issue #14)

1. **Envío gratis:** ¿el umbral vigente es $50.000 (manual, HIST-18) o $80.000 (CHANGELOG 0.9.0, chat de Lucas, banner)? Con ninguno de los dos se aplica en la app. ¿Tiene alguna otra condición, por ejemplo en la tabla de envíos del Excel que menciona Lucas?
2. **Checkout con carrito vacío:** el CHANGELOG 0.9.1 dice que se bloqueó, pero la app confirma la orden. ¿La versión 0.9.1 está desplegada en la demo?

## No llegué a verificar (A VERIFICAR)

3. **Cupón MINIMODA10:** el manual (sec. 3), el CHANGELOG 0.9.1 y Lucas dicen que hay un cupón de bienvenida del 10% sobre el subtotal. No lo probé. ¿Existe el campo de cupón en el checkout?
4. **Contraseña del registro:** el manual (sec. 4, sep 2026) dice mínimo 8 caracteres; los criterios HIST-12 (jul 2026) dicen mínimo 6. ¿Cuál es la regla vigente?
5. **Edad mínima de 18 años y términos obligatorios** en el registro (HIST-12): no los probé.
6. **Cuotas sin interés** (README, manual, HIST-21): no comparé la sección Créditos con las fichas de producto.
7. **Envío a cualquier país** (README): solo probé Argentina y el cambio de país; no revisé el costo para otros países ni la tabla de envíos, que según Lucas está en un Excel que no está en el kit.
8. **Contenido de /legal/envios:** el pie del sitio tiene un link «Envíos». No revisé si ahí aparece el umbral de envío gratis.
9. **Cambios dentro de 30 días por hola@minimoda.test** (manual sec. 6): la ficha de producto dice «Cambios dentro de 30 días», pero no revisé la página «Cambios y devoluciones».
10. **API:** el kit no trae documentación de API (OpenAPI). ¿Existe una API para probar envío, carrito u órdenes sin pasar por la interfaz?

## Otras observaciones

- **Carrito:** ¿el comportamiento correcto es el de la app («en memoria», como dice Lucas) o el del manual? Si es el de Lucas, falta actualizar el manual y el README.
- **Fechas del kit:** el manual es v0.6 de septiembre, pero el CHANGELOG llega a 0.9.1 (octubre). ¿Cuál es la fuente de verdad cuando no coinciden?
