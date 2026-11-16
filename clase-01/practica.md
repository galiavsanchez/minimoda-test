# Práctica clase 01: casos del registro de MiniModa con IA

**Sitio:** https://minimoda-navy.vercel.app/registro

> Así tiene que quedar tu entrega. Reemplazá cada `___tu respuesta aquí___` con lo tuyo.

## 1. Preparación
- Navegador y fecha: Google Chrome, 15/11/2026

## 2. Superficie elegida
- Elegí (chat o cowork): cowork
- Por qué: es la herramienta que suelo usar diariamente pero en mi computadora personal, lo cual no tiene skills especificas respecto a qa.

## 3. Preguntas a Gemini
| # | Pregunta | Respuesta (resumen) | ¿Acierto o error/invento? |
|---|----------|---------------------|---------------------------|
| 1 | ¿Qué campos pide el formulario de registro de https://minimoda-navy.vercel.app/registro? | Nombre, email, contraseña (mínimo 8), confirmar contraseña, edad (13 a 120), país (Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México y España) y casilla de términos y condiciones. | Acierto: los campos y la lista de países coinciden con la página. |
| 2 | ¿Cuál es el largo mínimo de la contraseña y qué edad se permite? | Contraseña de mínimo 8 caracteres. Edad: número entero entre 13 y 120. | Acierto: coincide con los mensajes "La contraseña debe tener al menos 8 caracteres." y "La edad debe estar entre 13 y 120.". Probé 13.5 y pide un número entero. |
| 3 | ¿Qué pasa si no acepto los términos? | Si no se marca la casilla "Acepto los términos y condiciones", no se puede completar el registro. Según la descripción de la página (validaciones para boundary testing y pruebas negativas), el sistema bloquea el envío y muestra un error de validación que exige marcar esa casilla obligatoria. | Error/invento: afirmó que la casilla es obligatoria, pero la página no la marca así. Lo dedujo de la descripción. El bloqueo sí ocurre, aunque no dio el texto exacto del mensaje ("Debés aceptar los términos."). |

- Un acierto: las reglas de contraseña y edad (pregunta 2) coinciden exactamente con las validaciones de la página, incluido que la edad debe ser un número entero.
- Un error o invento: en la pregunta 3 afirmó que la casilla de términos es "obligatoria", pero la página no marca ningún campo como obligatorio. Lo dedujo de la descripción del formulario y lo presentó como un hecho.

## 4. Primer modo
- Superficie y modo: Cowork de Claude, modelo Opus 5.5 con esfuerzo medio.
- Prompt de ejemplo:
  ```
  Sos QA. Vamos a probar el registro de https://minimoda-navy.vercel.app/registro
  Campos: nombre, email, contraseña, confirmar contraseña, edad, país y aceptar términos.
  1. Listá las reglas que se ven, los datos válidos e inválidos y los valores límite.
  2. Escribí 6 casos de prueba con: título, precondiciones, pasos con datos concretos,
     resultado esperado, prioridad (high/medium/low) y tipo (functional/negative/boundary).
  No inventes mensajes: si no sabés el texto exacto, marcalo "A VERIFICAR".
  ```
- Qué devolvió: 
Revisé el formulario en vivo. No lo envié, así que todos los mensajes de error y de éxito quedan A VERIFICAR.

1. Reglas, datos y valores límite

Lo que muestra la página:

Contraseña: la ayuda dice “Mínimo 8 caracteres.”
Edad: la ayuda dice “Número entero entre 13 y 120.” El campo es de tipo número.
País: es un desplegable que arranca en “Seleccioná un país” (sin valor). Las opciones son Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México y España.
Términos: es una casilla “Acepto los términos y condiciones” con un enlace para leerlos.
Email: el campo es de tipo email.
Nombre y Confirmar contraseña: no muestran ninguna regla.

Lo que hay en el código (sirve para diseñar las pruebas):

El formulario tiene noValidate y ningún campo tiene required, min, max, minlength ni pattern. Entonces el navegador no valida nada y toda la validación la hace la app. No se sabe qué campos son obligatorios: A VERIFICAR.
Todos los campos tienen data-testid (input-nombre, input-email, input-password, input-confirm, input-edad, input-pais, input-terminos, submit-registro). Te sirven directo para Playwright.
Campo	Válidos	Inválidos	Valores límite
Nombre	Galia	vacío, solo espacios	Mínimo y máximo: A VERIFICAR (no se ven)
Email	galia.qa01@example.com	galia@, galia.example.com, vacío, email ya registrado	—
Contraseña	Clave2026, Abcd1234 (8)	Abc1234 (7), vacío	7 ✗ / 8 ✓ / 9 ✓. Máximo: A VERIFICAR
Confirmar	igual a la contraseña	distinta, vacía, diferencia de mayúsculas (clave2026)	—
Edad	13, 30, 120	12, 121, 0, -1, 13.5, vacío	12 ✗ / 13 ✓ / 14 ✓ — 119 ✓ / 120 ✓ / 121 ✗
País	cualquiera de las 9 opciones	“Seleccioná un país” (vacío)	—
Términos	marcado	sin marcar	—
2. Casos de prueba

Precondición común: el navegador está en https://minimoda-navy.vercel.app/registro, con el formulario vacío y el idioma en ES.

CP-01: Registro exitoso con datos válidos

Prioridad: high · Tipo: functional
Precondición: el email galia.qa01@example.com no está registrado.
Pasos:
Nombre: Usuario Prueba
Email: usuario.qa01@example.com
Contraseña y Confirmar: Clave2026
Edad: 30
País: Argentina
Marcar términos
Clic en “Crear cuenta”
Resultado esperado: se crea la cuenta y no aparece ningún error. Mensaje o redirección: A VERIFICAR.

CP-02: Contraseña de 7 caracteres (un carácter menos que el mínimo)

Prioridad: high · Tipo: boundary
Pasos: los mismos que CP-01, pero con email usuario.qa01@example.com y contraseña y confirmación Abc1234.
Resultado esperado: no se registra y aparece un error en el campo Contraseña. Texto: A VERIFICAR.

CP-03: Edad 12 (justo debajo del mínimo)

Prioridad: high · Tipo: boundary
Pasos: los mismos que CP-01, con email usuario.qa01@example.com y edad 12.
Resultado esperado: no se registra y aparece un error en Edad. Texto: A VERIFICAR.

CP-04: Edad 120 (máximo permitido)

Prioridad: medium · Tipo: boundary
Pasos: los mismos que CP-01, con email usuario.qa01@example.com y edad 120.
Resultado esperado: se registra sin error en Edad (igual que CP-01). Para cubrir el otro lado del límite, repetir con 121: debe rechazarse.

CP-05: La confirmación no coincide con la contraseña

Prioridad: high · Tipo: negative
Pasos: los mismos que CP-01, con email usuario.qa01@example.com, contraseña Clave2026 y confirmación Clave2027.
Resultado esperado: no se registra y aparece un error en Confirmar contraseña. Texto: A VERIFICAR.

CP-06: Registro sin aceptar términos

Prioridad: high · Tipo: negative
Pasos: los mismos que CP-01, con email usuario.qa01@example.com y la casilla de términos sin marcar.
Resultado esperado: no se registra. Puede que el botón quede bloqueado o que aparezca un error junto a la casilla: el comportamiento y el texto son A VERIFICAR.

Quedan fuera de estos 6 y conviene agregarlos después:

email con formato inválido
email duplicado
edad decimal (13.5)
país sin seleccionar
formulario enviado vacío
máximo de caracteres de nombre y contraseña

Si querés, envío el formulario vacío para leer los textos reales de los errores y reemplazar los “A VERIFICAR”. Para eso necesito tu OK.

## 5. Otra superficie: comparación en 3 líneas
1. Velocidad: cowork tardó 48 segundos y chat 37 segundos. Cowork fue más lento porque abrió el navegador y revisó la página en vivo.
2. Calidad: cowork armó casos de una sola condición cada uno y aportó datos del código (data-testid, sin validación del navegador). El chat cubrió bien los dos lados de los límites pero combinó varias pruebas en un mismo caso (por ejemplo edad 12 y 13 en TC-02) lo que hace más difícil saber qué falló. Además el chat también leyó la página con su herramienta web no solo con lo que le pasé.
3. Inventos: ninguno inventó mensajes de error porque marcaron los textos como "A VERIFICAR" aunque en la página existen (por ejemplo "La contraseña debe tener al menos 8 caracteres."). El chat afirmó que hay un asterisco junto a "País" que la página no muestra. Cowork no inventó nada.

## 6. Mis 3 mejores casos (cargados en Qase, proyecto MiniModa)
Formato del título: `Registro: <qué se prueba>`
Captura de la suite en Qase con tus casos: `evidencias/qase-suite-casos.png`

### Caso 1: Registro: alta exitosa con datos válidos
- Precondiciones: estar en https://minimoda-navy.vercel.app/registro con el formulario vacío. El email usuario.qa01@example.com no está registrado.
- Pasos: 1. Nombre: Usuario Prueba. 2. Email: usuario.qa04@example.com. 3. Contraseña: Clave2026. 4. Confirmar contraseña: Clave2026. 5. Edad: 30. 6. País: Argentina. 7. Marcar "Acepto los términos y condiciones". 8. Hacer clic en "Crear cuenta".
- Resultado esperado: se crea la cuenta y aparece el mensaje "Registro exitoso! Bienvenido/a a MiniModa, Usuario Prueba. Te enviamos un email de bienvenida (ver Bandeja)."
- Evidencia: `evidencias/qase-MM-5-registro-alta-exitosa.png`

### Caso 2: Registro: contraseñas que no coinciden
- Precondiciones: estar en https://minimoda-navy.vercel.app/registro con el formulario vacío.
- Pasos: 1. Nombre: Usuario Prueba. 2. Email: usuario.qa05@example.com. 3. Contraseña: Clave2026. 4. Confirmar contraseña: Clave2027. 5. Edad: 30. 6. País: Argentina. 7. Marcar los términos. 8. Hacer clic en "Crear cuenta".
- Resultado esperado: no se crea la cuenta. Aparecen los mensajes "Las contraseñas no coinciden." y "Revisá los campos marcados."
- Evidencia: `evidencias/qase-MM-3-registro-password-no-coincide.png`

### Caso 3: Registro: sin aceptar los términos
- Precondiciones: estar en https://minimoda-navy.vercel.app/registro con el formulario vacío.
- Pasos: 1. Nombre: Usuario Prueba. 2. Email: usuario.qa06@example.com. 3. Contraseña: Clave2026. 4. Confirmar contraseña: Clave2026. 5. Edad: 30. 6. País: Argentina. 7. Dejar sin marcar "Acepto los términos y condiciones". 8. Hacer clic en "Crear cuenta".
- Resultado esperado: no se crea la cuenta. Aparecen los mensajes "Debés aceptar los términos." y "Revisá los campos marcados."
- Evidencia: `evidencias/qase-MM-4-registro-sin-terminos.png`

## 7. Mapa del harness
| Pieza | En lo que usé |
|-------|---------------|
| Modelo | Claude Opus 5.5 para los casos (chat y cowork). Gemini en Chrome para las preguntas de la sección 3. |
| App | La app de Claude (chat y cowork) y Gemini integrado en Google Chrome. |
| Harness | La app de Claude: el ciclo de trabajo (leyó la página, planeó y escribió los casos), las herramientas (navegador en cowork, lectura web en chat), los permisos (me pidió autorización antes de abrir el navegador) y el contexto de cada conversación. |
| MCP | No configuré ningún MCP. En cowork Claude usó la herramienta de navegador que trae la app. |
| Skill | Ninguna. Tampoco usé reglas como CLAUDE.md o AGENTS.md. |

## 8. Entrega
- Link de tu repo (pegalo también en el Telegram): https://github.com/galiavsanchez/minimoda-test/tree/main/clase-01
