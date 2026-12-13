# 2. La misma lista, como línea de tiempo en Cronografía

Fecha: 2026-12-13 · Estado: aceptado

## Contexto

Juanjo preguntó si la prueba de la célula se podía hacer con Cronografía, su aplicación
de líneas de tiempo. El formato de Cronografía recoge todo lo de cada prueba (fecha,
modelo, imagen, cita, nota y enlace), pero no las cifras grandes ni la tabla con su
columna «Lo que dije», que son lo principal de esta página.

## Decisión

- La página se queda como está, y la línea de tiempo es una vista más: un botón «Ver en
  línea de tiempo» en el resumen abre la línea en Cronografía, en otra pestaña. Juanjo
  aprobó esta propuesta («hazlo») frente a sustituir la página.
- El enlace se crea en el navegador al cargar la página, a partir de la lista `PRUEBAS`:
  un dibujo nuevo sale también en la línea sin tocar nada más. Es un enlace de
  Cronografía con los datos dentro (`https://cronografia.github.io/ver/#d=`, ADR 11 de
  Cronografía): el JSON de la línea comprimido con `deflate-raw` y en base64 de URL.
- Dos carriles, «Con errores» y «Correcta», con los mismos rojo y verde de la página.
  Cada hecho lleva como título el número de prueba y el modelo («7. OpenAI Image 2»),
  el mismo número que en la página, y como texto la descripción, el «Por qué» (ADR 3) y
  la nota; el mensaje de Telegram va como fuente. El veredicto no se repite en el texto
  porque Cronografía ya enseña el carril. Juanjo pidió el número para que se vea en la
  línea.
- Las imágenes son las grandes de la web publicada
  (`https://jjdeharo.github.io/prueba-celula/img/…`), con dirección completa: así caben
  en el enlace (Cronografía solo deja fuera las imágenes que no tienen dirección web) y
  no se duplican.
- Si el navegador no tiene `CompressionStream`, el botón no aparece.

## Evidencia

- El 13-12-2026 el enlace medía unos 3100 caracteres con 18 pruebas.
- El visor de Cronografía (`visor/visor.js`, al leer los datos) usa tal cual cualquier
  `imagen.src` que empiece por `https://`, y `datosParaEnlace` no las toca.
- Abierto en Cronografía con Chromium y Firefox, en escritorio y en móvil: se ven todos los
  dibujos con sus imágenes, sin errores ni recursos que fallen.

## Riesgos y limitaciones

- Una imagen añadida y aún no publicada no se ve en la línea hasta que se publique.
- Si cambia el formato del enlace de Cronografía, el botón dejaría de abrir la línea;
  `npm test` descomprime el enlace y comprueba que lleva todas las pruebas, pero no lo
  abre en Cronografía.
- En la línea no están las cifras grandes: van en una frase de la descripción.

## Alternativas descartadas

- Sustituir la página por la línea: se perdían las cifras y la tabla.
- Un enlace fijo copiado en la página: habría que rehacerlo con cada dibujo nuevo.
- Un paquete zip de Cronografía publicado aparte: duplica las imágenes y hay que
  regenerarlo a mano.

## Validación

`npm test` (Chromium y Firefox, claro y oscuro) comprueba que el botón existe y que su
enlace lleva un hecho por fila con la imagen en la web. Además, `probar-web` en Chromium,
Firefox y WebKit, en escritorio y móvil, con tema claro y oscuro, el 13-12-2026.
