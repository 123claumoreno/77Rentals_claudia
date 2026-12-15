---
name: estilo-comic
description: Crea o edita videos verticales "Estilo Cómic" de 77Rentals (páginas de cómic moradas que se mueven, globos, onomatopeyas, familia de 3 y su perro) con Remotion en cuentos/. Úsalo cuando Claudia pida un cómic, un video estilo cómic, o cambiar el video "cómo reservar".
---

> Corre todo desde `cuentos/`. Lo que Claudia tenga que ver va a `videos/cuentos/` con su enlace de GitHub (ver `cuentos/CLAUDE.md`).

# Estilo Cómic

Lee primero `cuentos/src/estilos/comic/ESTILO.md`: es cómo se ve y no se cambia sin que ella lo pida.

## Archivos
- `src/estilos/comic/Comic.tsx`: el motor (cabecera "PASO n", recuadro de texto, cambio diagonal, música, voz).
- `src/estilos/comic/escenas.tsx`: la biblioteca de escenas (`ESCENAS_COMIC`).
- `src/estilos/comic/personajes.tsx`: la familia (`Persona` con quien = mama, papa, nina) y el perro (`Perro`).
- `src/estilos/comic/kit.tsx`: letras, colores, `Panel`, `Globo`, `Sfx`, `Rayos`, `Estrella`.
- Historia de ejemplo: `src/historias/como-reservar.ts` (video `Comic-como-reservar`).

## Escenas disponibles
portada, planea, vuelos, contacto, opciones, confirma, correo, llegada, granDia, disfruta, ayuda, cierre.
Cada escena de la historia lleva `titulo` (va en la cabecera) y `texto` (va en el recuadro). portada y cierre no llevan número de paso.

## Renderizar
En esta nube, el navegador de Remotion no confía en el proxy y falla al bajar letras de Google. Usa siempre el Chromium de la sesión:
```
B=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome
npx remotion still src/index.ts Comic-<id> out/prueba.png --frame=60 --scale=0.5 --browser-executable=$B
npx remotion render src/index.ts Comic-<id> out/<id>.mp4 --browser-executable=$B
```
Mira tú los cuadros antes de mostrárselos. Voz: skill `voz-cuentacuentos` (la marca no se dice en voz alta).

## Claudia en el cómic
Claudia sale como ella misma: `Persona quien="claudia"` (pelo rubio crespo, ropa blanca, el logo real de 77Rentals como tarjetita en la blusa). `telefono` la pone hablando por teléfono y `habla` le mueve la boca. `ClaudiaCara` es su carita redonda para los chats. Sale en el paso 3 (contesta) y en el paso 7 (la llamada con la mamá).

## Historia "Un regalo para papá y mamá" (Faisuly)
`src/historias/regalo-faisuly.ts`, escenas en `src/estilos/comic/escenas-regalo.tsx`. Personajes nuevos en `Persona`: `abuelo` (canas, bigote, sombrero aguadeño, carriel), `abuela` (canas en moño, delantal), `faisuly` (pelo largo con flor), `esposo`. `joven` les pone el pelo oscuro (recuerdos). `cabecera: 'corazon'` en la historia cambia "PASO n" por un corazón.

Voces: "cómo reservar" está narrado con Nani (ns0NIIHj91pPryigxWWq); "regalo-faisuly" con Lina (LFPF8KKa6I80gVC8r51Z), que es la que quedó en `voz.json`. Si vuelves a narrar el de cómo reservar, primero vuelve a poner a Nani en `voz.json` (`node scripts/voz.mjs agregar 4526ce7b03b42371179855036b1cef4552c12f149cd712b75b956603a0488ca8 ns0NIIHj91pPryigxWWq "Nani"`).

## Ropa y plataformas
- `ropa="destino"` en `Persona` les pone ropa de vacaciones y sombreros (se usa desde el paso 9, ya en el destino).
- El cierre muestra "Encuéntranos en" con los 6 logos de `brand/platforms/` (copiados en `public/img/plataformas/`) en un recuadro blanco, igual que la historia de Beneficios. Claudia lo prefiere así.

## Cómo le muestras el video a Claudia
No puede abrir GitHub. Publica una página (artifact) con el video y dale el enlace de claude.ai. La del video "cómo reservar" es https://claude.ai/artifact/NJGGLyKatTyTeKNRy1vT1m (slug ac78f68b-9777-4572-b2f9-c8ce5018899c): al republicar, no uses #t= en el video (se come el inicio), usa poster; cambia el nombre del archivo del video (video-v9.mp4...) para que el celular no muestre la versión vieja.

## Música
`public/music.mp3` suena unos 54 s (luego silencio). En el cómic se repite sola con un cruce de 4 s (`Musica` en `Comic.tsx`), así cubre todo el video. La clave de ElevenLabs no tiene permiso para ver los créditos: antes de crear música nueva con ElevenLabs, pregúntale a Claudia y espera su sí.
