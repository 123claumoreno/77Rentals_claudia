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
