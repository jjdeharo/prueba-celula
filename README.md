# La prueba de la célula

Cada vez que sale un modelo de IA nuevo que dibuja, Juan José de Haro le pide lo mismo:
una célula animal con sus orgánulos rotulados. Esta página reúne los resultados que ha
ido compartiendo de 2025 a 2026 en los grupos de Telegram ChatGPT-IA-edu y EduMedia-IAG,
con el veredicto de cada dibujo, bien o con errores, y por qué.

**Abrir la página:** https://jjdeharo.github.io/prueba-celula/

No guarda nada, no pide datos y no se comunica con ningún otro servidor
([privacidad](https://jjdeharo.github.io/prueba-celula/privacidad.html)).

## Cambiar algo

Todo está en `index.html`: las pruebas son la lista `PRUEBAS` del script, una entrada
por dibujo (fecha, modelo, si está bien, imagen, por qué, una nota y el enlace al
mensaje). Las cifras y la línea de puntos se calculan solas.

El botón «Ver en línea de tiempo» abre la misma lista en
[Cronografía](https://cronografia.github.io/): el enlace se crea solo a partir de `PRUEBAS`
y usa las imágenes de la web publicada (ADR 2).

Cada imagen va en `img/` dos veces: `NOMBRE.jpg`, la grande, y `min-NOMBRE.jpg`, la
miniatura de 480 px (`convert NOMBRE.jpg -resize 480x480 -quality 80 min-NOMBRE.jpg`).

Las pruebas (`npm install`, `npx playwright install chromium firefox` y `npm test`)
comprueban que la página carga sin errores en Chromium y Firefox, que todas las imágenes
existen, que el visor se abre y pasa de una a otra, que el enlace a Cronografía lleva todas las pruebas, y la accesibilidad con axe.

El porqué de cada decisión está en [docs/adr](docs/adr/).

## Licencias

© 2026 [Juan José de Haro](https://bilateria.org). Código, AGPL v3 ([LICENSE](LICENSE));
textos, CC BY-SA 4.0 ([LICENSE-CONTENIDOS](LICENSE-CONTENIDOS)). Las imágenes son los
resultados de cada modelo, reproducidos para comentarlos.

Hecho con IA, en el [nivel 4 del MIAE](https://jjdeharo.github.io/miae/?nivel=4), con Claude.
