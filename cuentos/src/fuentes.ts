/* Letras guardadas en public/fonts (variables, alfabeto latino, licencia OFL de Google Fonts).
   Se cargan desde el proyecto y no desde internet, así el video se arma igual sin conexión. */
import {continueRender, delayRender, staticFile} from 'remotion';

const cargar = (familia: string, archivo: string, pesos: string) => {
  if (typeof document === 'undefined') return `'${familia}'`;
  const h = delayRender(`Letra ${familia}`);
  const face = new FontFace(familia, `url(${staticFile(`fonts/${archivo}`)}) format('woff2')`, {weight: pesos});
  face
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(h);
    })
    .catch((e) => {
      console.error(`No pude cargar la letra ${familia}`, e);
      continueRender(h);
    });
  return `'${familia}'`;
};

export const outfit = cargar('Outfit', 'outfit.woff2', '100 900');
export const serif = cargar('Cormorant Garamond', 'cormorant.woff2', '300 700');
export const hand = cargar('Caveat', 'caveat.woff2', '400 700');
export const fraunces = cargar('Fraunces', 'fraunces.woff2', '100 900');
export const bangers = cargar('Bangers', 'bangers.woff2', '400');
export const pacifico = cargar('Pacifico', 'pacifico.woff2', '400');
export const playfair = cargar('Playfair Display', 'playfair.woff2', '400 900');
export const baloo = cargar('Baloo 2', 'baloo.woff2', '400 800');
