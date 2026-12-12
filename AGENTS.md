# La prueba de la célula: instrucciones para agentes

Lee el [README](README.md): dice dónde está cada cosa.

- Una sola página estática (`index.html`) sin dependencias ni compilación. Las pruebas son
  la lista `PRUEBAS` del script.
- El veredicto de cada dibujo («Correcta» o «Con errores») y lo que se cita en «Lo que
  dije» son de Juanjo, copiados de sus mensajes de Telegram. El agente no pone frases suyas
  en esa columna ni explica por su cuenta sus marcas rojas: si falta su comentario, la fila
  lleva solo la nota.
- No se publica una imagen con derechos reservados (la de la prueba 3 llevaba marca de
  agua de una licencia de Google): la fila se queda con una nota en su lugar.
- El repositorio es público: sin nombres de otras personas de los grupos.
- De momento solo en castellano; se traduce a catalán, gallego, euskera e inglés cuando
  esté cerrada (ADR 1).
- Cada cambio de la página sube la versión del pie y lleva su etiqueta y su publicación
  en GitHub. Antes de darlo por terminado, `npm test`.
- Si cambia el nombre, la frase o la dirección, se pone al día su ficha `prueba-celula` en
  `datos/catalogo.json` del IES Bilateria (`jjdeharo.github.io`), con las traducciones.
