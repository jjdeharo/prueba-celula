# La prueba de la célula: instrucciones para agentes

Lee el [README](README.md): dice dónde está cada cosa.

- Una sola página estática (`index.html`) sin dependencias ni compilación. Las pruebas son
  la lista `PRUEBAS` del script.
- El veredicto de cada dibujo («Correcta» o «Con errores») y lo que se cita en «Lo que
  dije» son de Juanjo, copiados de sus mensajes de Telegram. El agente no pone frases suyas
  en esa columna ni explica por su cuenta sus marcas rojas: si falta su comentario, la fila
  lleva solo la nota.
- Solo entran dibujos hechos por un modelo de IA: una imagen sacada de internet o de un
  banco de imágenes no es una prueba y no se publica.
- El repositorio es público: sin nombres de otras personas de los grupos.
- De momento solo en castellano; se traduce a catalán, gallego, euskera e inglés cuando
  esté cerrada (ADR 1).
- Cada cambio de la página sube la versión del pie y lleva su etiqueta y su publicación
  en GitHub. Antes de darlo por terminado, `npm test`.
- Si cambia el nombre, la frase o la dirección, se pone al día su ficha `prueba-celula` en
  `datos/catalogo.json` del IES Bilateria (`jjdeharo.github.io`), con las traducciones.
