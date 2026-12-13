# La prueba de la célula: instrucciones para agentes

Lee el [README](README.md): dice dónde está cada cosa.

- Una sola página estática (`index.html`) sin dependencias ni compilación. Las pruebas son
  la lista `PRUEBAS` del script.
- El veredicto de cada dibujo («Correcta» o «Con errores») es de Juanjo. La columna «Por
  qué» (campo `p`) describe en una o dos frases qué está bien o mal; la cita literal queda
  en Telegram, por el enlace. El agente puede proponer errores que Juanjo no marcó, pero
  cada descripción nueva o cambiada la aprueba él antes de publicarla (ADR 3).
- Solo entran dibujos hechos por un modelo de IA directamente a partir de una petición:
  ni una imagen sacada de internet o de un banco de imágenes, ni un dibujo hecho copiando
  o retocando un ejemplo.
- El repositorio es público: sin nombres de otras personas de los grupos.
- De momento solo en castellano; se traduce a catalán, gallego, euskera e inglés cuando
  esté cerrada (ADR 1).
- Cada cambio de la página sube la versión del pie y lleva su etiqueta y su publicación
  en GitHub. Antes de darlo por terminado, `npm test`.
- Si cambia el nombre, la frase o la dirección, se pone al día su ficha `prueba-celula` en
  `datos/catalogo.json` del IES Bilateria (`jjdeharo.github.io`), con las traducciones.
