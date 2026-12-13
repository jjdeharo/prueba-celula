# 1. Una sola página en la cuenta de Juanjo, en castellano hasta que esté cerrada

Fecha: 2026-12-12 · Estado: aceptado

## Contexto

Juanjo prueba desde 2025 si los modelos de IA dibujan bien una célula animal y comparte
los resultados en ChatGPT-IA-edu y EduMedia-IAG. Pidió reunirlos en una tabla para
publicarla y añadirla al IES Bilateria. Sus aplicaciones suelen tener casa propia (una
organización de GitHub) y salir en cinco idiomas, pero esta es una página de contenido,
no una aplicación, y todavía faltaban sus comentarios en las dos pruebas del 12-12-2026.

## Decisión

- Repositorio `jjdeharo/prueba-celula`, servido en `jjdeharo.github.io/prueba-celula/`.
  Juanjo lo eligió entre esta opción y una organización propia.
- Sale en castellano. Se traduce a catalán, gallego, euskera e inglés cuando la tabla esté
  cerrada; la ficha del IES Bilateria va ya en los cinco idiomas. Lo eligió Juanjo.
- Cada fila se distingue de un vistazo por su veredicto: franja, fondo y etiqueta verdes
  (correcta) o rojos (con errores), y una línea de puntos arriba con el mismo color.
  Juanjo pidió que se viese bien qué dibujos están bien hechos y cuáles no.
- Las imágenes se amplían en un visor que crece desde la miniatura, con flechas para
  pasar de una a otra. Lo pidió Juanjo.
- Solo entran dibujos hechos por un modelo. La imagen del Aprendizaje guiado de Gemini
  (07-08-2025) se quitó: Juanjo confirmó que era una imagen de internet. También se
  quitó, a petición suya, la de Nano Banana Pro copiando un dibujo de Wikipedia (23-11-2025),
  y el 13-12-2026 la de ChatGPT copiando otro (17-12-2025): solo cuentan los dibujos hechos
  directamente a partir de una petición, sin ejemplo.

## Alternativas descartadas

- Organización propia (`prueba-celula.github.io`): demasiada estructura para una página.
- Traducir ya: cada comentario nuevo obligaría a rehacer las cinco versiones.
- Una tabla HTML clásica: en el móvil no cabe; las filas son tarjetas que se apilan.

## Consecuencias

Añadir una prueba es añadir una entrada a la lista y dos imágenes. La traducción queda
pendiente hasta que Juanjo dé la tabla por cerrada.

## Validación

`npm test` en Chromium y Firefox; además, `probar-web` en Chromium, Firefox y WebKit, en
escritorio, móvil y tableta, con tema claro y oscuro, sin errores el 12-12-2026.
