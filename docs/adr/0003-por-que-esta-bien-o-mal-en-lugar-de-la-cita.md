# 3. «Por qué» está bien o mal, en lugar de la cita

Fecha: 2026-12-13 · Estado: aceptado

## Contexto

Al principio, cada fila llevaba en «Lo que dije» la cita literal del mensaje de Telegram de
Juanjo. Fuera del chat, muchas citas no se entendían («Desde servidor USA. Un desastre la
célula») o no decían qué fallaba («Tienen los fallos típicos que tienen las IA»). Juanjo
propuso cambiarlas por una descripción de por qué el dibujo está bien o mal, ya que el
enlace al mensaje sigue en la fila, y pidió que se hiciera también en la línea de tiempo
de Cronografía (ADR 2) y que se añadieran los errores que él no detectó en su momento.

## Decisión

- La columna pasa a llamarse «Por qué» y lleva, en una o dos frases, qué está bien o mal
  en cada dibujo (campo `p` de `PRUEBAS`). Debajo sigue «Ver el mensaje en Telegram».
- Las descripciones salen de lo que Juanjo dijo y marcó en rojo, más los errores que el
  agente vio al repasar cada dibujo el 13-12-2026. Juanjo revisó y aprobó todas antes de
  publicarlas.
- Se mantienen las notas que dicen de quién son las marcas rojas.
- Criterio de Juanjo sobre las vacuolas: la célula animal no tiene una vacuola grande como
  la de una vegetal; las pequeñas sí valen. Por eso la vacuola grande de Gemini 4 Neon es un
  error y las «vacuolas pequeñas» de ChatGPT con GPT-5.5 no lo son.

## Alternativas descartadas

- Mantener la cita: es lo que Juanjo dijo, pero no explica el veredicto a quien no estuvo
  en el grupo.
- Poner la cita y la descripción: alarga cada fila, y la cita ya está a un clic.
- Dejar solo los errores que Juanjo marcó: varios dibujos tenían más, y él pidió añadirlos.

## Consecuencias

Cada prueba nueva necesita su descripción, aprobada por Juanjo. Las frases de Telegram ya no
se copian en la página.
