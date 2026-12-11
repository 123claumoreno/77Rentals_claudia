/* ESTILO CÓMIC: shared pieces. Fonts, colours, panels, speech bubbles, sound-effect words. */
import React from 'react';
import {interpolate, spring, useCurrentFrame, Easing} from 'remotion';
import {continueRender, delayRender, staticFile} from 'remotion';
import {INK} from './personajes';

/* The comic letters live in public/fonts/comic (free Google Fonts), so rendering never depends on the internet. */
const FUENTES: [string, string, string][] = [
  ['ComicBangers', 'bangers.woff2', '400'],
  ['ComicFraunces', 'fraunces-700.woff2', '700'],
  ['ComicFraunces', 'fraunces-900.woff2', '900'],
  ['ComicNeue77', 'comicneue-700.woff2', '700'],
  ['ComicMarker', 'permanentmarker.woff2', '400'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('Letras del cómic');
  Promise.all(
    FUENTES.map(([fam, file, weight]) => {
      const ff = new FontFace(fam, `url(${staticFile(`fonts/comic/${file}`)}) format('woff2')`, {weight});
      return ff.load().then((x) => document.fonts.add(x));
    }),
  ).then(() => continueRender(h), (e) => { console.error(e); continueRender(h); });
}

export const F = {
  sfx: 'ComicBangers, Impact, sans-serif',
  titulo: 'ComicFraunces, Georgia, serif',
  globo: 'ComicNeue77, sans-serif',
  mano: 'ComicMarker, cursive',
};

/* Purple leads; the other colours are accents. */
export const K = {
  pagina: '#341D63',
  paginaPunto: '#4A2A85',
  logoFondo: '#3B2055',
  morado: '#5B2C91',
  violeta: '#7B4FC4',
  lavanda: '#C9B6F2',
  lila: '#B79CE0',
  oro: '#CBA54D',
  oroClaro: '#F4C542',
  rosa: '#F7A1C4',
  turquesa: '#3FB8AF',
  cielo: '#8ED1FC',
  coral: '#FF7A59',
  crema: '#FFF8E7',
  sombra: '#120A24',
  ink: INK,
};

export const FPS = 30;
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const pop = (f: number, delay = 0, damping = 9) => spring({frame: f - delay, fps: FPS, config: {damping, stiffness: 170, mass: 0.6}});
export const tramo = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing: Easing.inOut(Easing.cubic)});

export const puntos = (color: string, size = 26) => ({
  backgroundImage: `radial-gradient(${color} 22%, transparent 25%)`,
  backgroundSize: `${size}px ${size}px`,
});

/* Rotating sunburst, the classic comic "action" background. */
export const Rayos: React.FC<{a: string; b: string; cx?: string; cy?: string; vel?: number}> = ({a, b, cx = '50%', cy = '50%', vel = 0.25}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `repeating-conic-gradient(from ${f * vel}deg at ${cx} ${cy}, ${a} 0deg 9deg, ${b} 9deg 18deg)`,
      }}
    />
  );
};

/* A comic panel: thick ink border, hard shadow, slams in with a bounce. Children = SVG art in panel coordinates. */
export const Panel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  bg: string;
  delay?: number;
  rot?: number;
  dots?: string;
  rayos?: [string, string];
  rayosC?: [string, string];
  children?: React.ReactNode;
  html?: React.ReactNode;
}> = ({x, y, w, h, bg, delay = 0, rot = 0, dots, rayos, rayosC, children, html}) => {
  const f = useCurrentFrame();
  const p = pop(f, delay, 11);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        border: `9px solid ${INK}`,
        borderRadius: 8,
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: bg,
        boxShadow: `14px 14px 0 ${K.sombra}`,
        transform: `scale(${0.55 + 0.45 * p}) rotate(${rot + (1 - p) * -9}deg)`,
        opacity: Math.min(1, p * 2.5),
      }}
    >
      {rayos && <Rayos a={rayos[0]} b={rayos[1]} cx={rayosC?.[0]} cy={rayosC?.[1]} />}
      {dots && <div style={{position: 'absolute', inset: 0, ...puntos(dots, 24)}} />}
      <svg width={w - 18} height={h - 18} viewBox={`0 0 ${w - 18} ${h - 18}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {children}
      </svg>
      {html}
    </div>
  );
};

/* Speech bubble (HTML so the letters look crisp). cola = where the tail points. */
export const Globo: React.FC<{
  x: number;
  y: number;
  w: number;
  delay?: number;
  cola?: 'izq' | 'der' | 'no';
  colaX?: number;
  bg?: string;
  size?: number;
  font?: string;
  color?: string;
  center?: boolean;
  children: React.ReactNode;
}> = ({x, y, w, delay = 0, cola = 'izq', colaX = 60, bg = 'white', size = 40, font, color = '#251547', center, children}) => {
  const f = useCurrentFrame();
  const p = pop(f, delay, 8);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        transform: `scale(${p})`,
        transformOrigin: cola === 'der' ? '85% 110%' : cola === 'izq' ? '15% 110%' : '50% 50%',
        opacity: p > 0.02 ? 1 : 0,
      }}
    >
      <div
        style={{
          position: 'relative',
          background: bg,
          border: `6px solid ${INK}`,
          borderRadius: 38,
          padding: '16px 26px',
          fontFamily: font ?? F.globo,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.15,
          color,
          textAlign: center ? 'center' : 'left',
          boxShadow: `7px 7px 0 ${K.sombra}`,
        }}
      >
        {children}
        {cola !== 'no' && (
          <svg width={60} height={50} style={{position: 'absolute', bottom: -44, left: cola === 'izq' ? colaX : undefined, right: cola === 'der' ? colaX : undefined}}>
            <path d={cola === 'izq' ? 'M 4 0 L 10 44 L 40 0' : 'M 56 0 L 50 44 L 20 0'} fill={bg} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <rect x={6} y={-6} width={44} height={8} fill={bg} />
          </svg>
        )}
      </div>
    </div>
  );
};

/* Sound-effect word: ¡ZAS!, ¡DING! Big comic letters that stamp in and wobble. */
export const Sfx: React.FC<{x: number; y: number; texto: string; size?: number; color?: string; rot?: number; delay?: number; sombra?: string}> = ({
  x,
  y,
  texto,
  size = 110,
  color = K.oroClaro,
  rot = -8,
  delay = 0,
  sombra = INK,
}) => {
  const f = useCurrentFrame();
  const p = pop(f, delay, 6);
  const w = 1 + Math.sin((f - delay) / 5) * 0.03;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontFamily: F.sfx,
        fontSize: size,
        color,
        letterSpacing: 2,
        WebkitTextStroke: `${Math.max(5, size * 0.07)}px ${INK}`,
        paintOrder: 'stroke fill',
        textShadow: `${size * 0.06}px ${size * 0.06}px 0 ${sombra}`,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${p * w})`,
        opacity: p > 0.02 ? 1 : 0,
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}
    >
      {texto}
    </div>
  );
};

/* Starburst badge drawn in SVG. */
export const Estrella: React.FC<{r: number; r2?: number; puntas?: number; fill: string; stroke?: number}> = ({r, r2 = r * 0.78, puntas = 16, fill, stroke = 7}) => {
  const pts = Array.from({length: puntas * 2}, (_, i) => {
    const a = (i * Math.PI) / puntas;
    const rr = i % 2 ? r2 : r;
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} stroke={INK} strokeWidth={stroke} strokeLinejoin="round" />;
};

export const Corazon: React.FC<{x: number; y: number; s?: number; fill?: string}> = ({x, y, s = 1, fill = '#FF5E8E'}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 18 C -30 -6 -26 -34 -6 -30 C 0 -29 0 -24 0 -22 C 0 -24 0 -29 6 -30 C 26 -34 30 -6 0 18 Z"
    fill={fill}
    stroke={INK}
    strokeWidth={5}
    strokeLinejoin="round"
  />
);

export const Nube: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 20 Q -90 -14 -56 -16 Q -50 -50 -12 -44 Q 14 -70 44 -42 Q 84 -46 80 -6 Q 100 20 70 26 Z" fill="white" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/* Little round "host" avatar for chats: a gold house on purple (a doodle, not the logo). */
export const Avatar: React.FC<{size?: number}> = ({size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={29} fill={K.morado} stroke={INK} strokeWidth={4} />
    <path d="M 16 33 L 32 18 L 48 33 M 21 30 L 21 46 L 43 46 L 43 30" fill="none" stroke={K.oro} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
    <rect x={28} y={35} width={8} height={11} fill={K.oro} />
  </svg>
);
