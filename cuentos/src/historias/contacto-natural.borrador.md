# Borrador: voz más natural para "contacto"

Borrador, sin aplicar. No cambia `contacto.ts` ni `voz.json`.
El `texto` en pantalla sigue igual; solo cambia lo que dice la voz (`dicho`).
Las etiquetas entre corchetes van en inglés porque así las documenta Eleven v4.
Primero hay que probar una frase con `probar`: si la voz lee la etiqueta en voz alta, se quita.

## Ajustes propuestos para voz.json (modelo eleven_v4, igual que ahora)

    "ajustes": {"stability": 0.35, "similarity_boost": 0.7, "clone_strength": 0}

(En Eleven v4 no existen `style` ni `speed`: el ritmo se maneja con la puntuación del texto.)

## Escenas (texto en pantalla, luego dicho propuesto)

1. portada
   - texto: Recuerda: tienes varias formas de comunicarte con nosotros.
   - dicho: [casual, warm] ¡Hola! Te recuerdo algo: tienes varias formas de comunicarte con nosotros.

2. servicios
   - texto: ¿Buscas hospedaje, un tour o coaching personalizado? Aquí te ayudamos.
   - dicho: ¿Buscas hospedaje, un tour... o coaching personalizado? ¡Aquí te ayudamos!

3. whatsapp
   - texto: Escríbenos por WhatsApp o envíanos un correo.
   - dicho: Es muy fácil: escríbenos por WhatsApp, o si prefieres, envíanos un correo.

4. redes
   - texto: También nos encuentras en nuestra página web y en Instagram.
   - dicho: Y también nos encuentras en nuestra página web... y en Instagram.

5. ciudades
   - texto: Cartagena, Santa Marta y Bogotá te esperan.
   - dicho: [excited] ¡Cartagena, Santa Marta y Bogotá te esperan!

6. cierre
   - texto: Your host, Claudia Moreno.
   - dicho: [warm, smiling] Con cariño, your host, Claudia Moreno.

## Versión sin etiquetas (si la prueba muestra que las lee en voz alta)

1. ¡Hola! Te recuerdo algo: tienes varias formas de comunicarte con nosotros.
2. ¿Buscas hospedaje, un tour... o coaching personalizado? ¡Aquí te ayudamos!
3. Es muy fácil: escríbenos por WhatsApp, o si prefieres, envíanos un correo.
4. Y también nos encuentras en nuestra página web... y en Instagram.
5. ¡Cartagena, Santa Marta y Bogotá te esperan!
6. Con cariño, your host, Claudia Moreno.

## Frase de prueba (una sola, con los ajustes nuevos)

    node scripts/voz.mjs probar "[casual, warm] ¡Hola! Te recuerdo algo: tienes varias formas de comunicarte con nosotros."
