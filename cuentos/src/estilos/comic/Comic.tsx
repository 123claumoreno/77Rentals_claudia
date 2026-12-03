/* ESTILO CÓMIC · 77Rentals
   Viñetas de cómic con los colores de la marca (morado #341D63, dorado #CBA54D, blanco),
   trama de puntos, líneas de velocidad, globos de diálogo y onomatopeyas que rebotan.
   Las escenas entran con golpe (rebote y sacudida) y se pasa de una a otra con un barrido diagonal.
   Todo se dibuja con código: no hay fotos. Hoja de estilo: ESTILO.md en esta carpeta. */
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadFraunces} from '@remotion/google-fonts/Fraunces';
import {outfit} from '../../theme';
import type {Historia} from '../../historias/tipos';
import {Narracion, VOZ_INICIO, tieneVoz, vozDe} from '../../motor/voz';

const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const fraunces = loadFraunces('normal', {weights: ['600', '900'], subsets: ['latin']}).fontFamily;

/* ---- hoja de estilo ---- */
export const ESTILO = {
  morado: '#341D63',
  moradoLogo: '#3B2055', // el fondo del logo: el borde desaparece
  tinta: '#251547',
  moradoClaro: '#F1EEF6',
  dorado: '#CBA54D',
  doradoClaro: '#E0C585',
  blanco: '#FFFFFF',
  titulo: fraunces,
  texto: outfit, // General Sans no está en Google Fonts; Outfit es la sans más cercana del kit
  barrido: 20, // cuadros del barrido entre escenas
};
const {morado, tinta, moradoClaro, dorado, doradoClaro, blanco} = ESTILO;

/* ---- movimiento ---- */
const pop = (f: number, at: number, damping = 9) => spring({frame: f - at, fps: FPS, config: {damping, stiffness: 140, mass: 0.8}});
const sacudida = (f: number, at: number) => {
  const k = f - at;
  if (k < 0 || k > 14) return 0;
  return Math.sin(k * 2.4) * (14 - k) * 1.3;
};

/* ---- ingredientes ---- */
const Trama: React.FC<{color: string; fondo: string; paso?: number; op?: number}> = ({color, fondo, paso = 30, op = 1}) => (
  <AbsoluteFill style={{background: fondo}}>
    <AbsoluteFill style={{opacity: op, backgroundImage: `radial-gradient(${color} 22%, transparent 25%)`, backgroundSize: `${paso}px ${paso}px`}} />
  </AbsoluteFill>
);

const Velocidad: React.FC<{color: string; cx?: number; cy?: number; n?: number}> = ({color, cx = 400, cy = 380, n = 28}) => {
  const f = useCurrentFrame();
  const g = f * 0.4;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a = ((i / n) * 360 + g + (i % 3) * 3) * (Math.PI / 180);
        const w = i % 2 ? 0.035 : 0.06;
        const r1 = 1200;
        const r0 = 230 + (i % 4) * 40;
        const p = (r: number, d: number) => `${cx + Math.cos(a + d) * r},${cy + Math.sin(a + d) * r}`;
        return <polygon key={i} points={`${p(r0, 0)} ${p(r1, -w)} ${p(r1, w)}`} fill={color} />;
      })}
    </g>
  );
};

/** estallido de onomatopeya (¡LISTO!, ¡WOW!...) */
const Grito: React.FC<{texto: string; x: number; y: number; size?: number; at?: number; rot?: number}> = ({texto, x, y, size = 360, at = 14, rot = -8}) => {
  const f = useCurrentFrame();
  const s = pop(f, at, 7);
  const n = 14;
  const pts = Array.from({length: n * 2})
    .map((_, i) => {
      const a = (i / (n * 2)) * Math.PI * 2;
      const r = i % 2 ? 0.62 : 1 - (i % 4 === 0 ? 0 : 0.08);
      return `${50 + Math.cos(a) * 50 * r},${50 + Math.sin(a) * 42 * r}`;
    })
    .join(' ');
  const fs = Math.min(17, 88 / Math.max(texto.length, 4));
  const wob = Math.sin(f / 5) * 3;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${s}) rotate(${rot + wob}deg)`}}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{overflow: 'visible'}}>
        <polygon points={pts} fill={tinta} transform="translate(2.5 3)" />
        <polygon points={pts} fill={dorado} stroke={tinta} strokeWidth={2.2} strokeLinejoin="round" />
        <text x={50} y={50 + fs * 0.36} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={fs} fill={tinta}>
          {texto}
        </text>
      </svg>
    </div>
  );
};

/** la viñeta: marco grueso, sombra dura, entra de golpe */
const Vineta: React.FC<{children: React.ReactNode; fondo: string; top?: number; h?: number; rot?: number}> = ({children, fondo, top = 340, h = 800, rot = -1.5}) => {
  const f = useCurrentFrame();
  const s = pop(f, 0, 11);
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        top,
        width: 900,
        height: h,
        transform: `translate(${sacudida(f, 6)}px, ${sacudida(f, 6) * 0.6}px) scale(${0.55 + 0.45 * s}) rotate(${rot * s + (1 - s) * -10}deg)`,
        opacity: Math.min(1, s * 2),
        border: `10px solid ${tinta}`,
        borderRadius: 22,
        boxShadow: `18px 18px 0 ${tinta}`,
        background: fondo,
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 880 780" width={880} height={h - 20} preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', left: 0, top: 0}}>
        {children}
      </svg>
    </div>
  );
};

/** número del tip arriba a la izquierda */
const Etiqueta: React.FC<{texto: string}> = ({texto}) => {
  const f = useCurrentFrame();
  const s = pop(f, 4);
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        top: 180,
        padding: '14px 34px',
        background: tinta,
        color: dorado,
        borderRadius: 999,
        fontFamily: fraunces,
        fontWeight: 900,
        fontSize: 64,
        letterSpacing: 2,
        transform: `translateX(${(1 - s) * -500}px) rotate(-4deg)`,
        boxShadow: `8px 8px 0 ${dorado}`,
      }}
    >
      {texto}
    </div>
  );
};

/** título en recuadro blanco + recuadro de narrador dorado, como en los cómics */
const Leyenda: React.FC<{titulo: string; nota?: string; top?: number}> = ({titulo, nota, top = 1185}) => {
  const f = useCurrentFrame();
  const a = pop(f, 10, 12);
  const b = pop(f, 24, 14);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top,
          padding: '22px 34px',
          background: blanco,
          border: `8px solid ${tinta}`,
          borderRadius: 16,
          boxShadow: `12px 12px 0 ${dorado}`,
          fontFamily: fraunces,
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1.02,
          color: morado,
          textAlign: 'center',
          transform: `translateY(${(1 - a) * 500}px) rotate(${-2 * a}deg)`,
        }}
      >
        {titulo}
      </div>
      {nota && (
        <div
          style={{
            position: 'absolute',
            left: 120,
            right: 90,
            top: top + 240,
            padding: '18px 28px',
            background: doradoClaro,
            border: `6px solid ${tinta}`,
            fontFamily: ESTILO.texto,
            fontWeight: 600,
            fontSize: 42,
            lineHeight: 1.18,
            color: tinta,
            transform: `translateX(${(1 - b) * 1100}px) rotate(${1.2 * b}deg)`,
          }}
        >
          {nota}
        </div>
      )}
    </>
  );
};

type Datos = {texto: string; nota?: string; grito?: string; etiqueta?: string};

/* ---- dibujitos (coordenadas de la viñeta: 880 × 780) ---- */
const Chulo: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], clamp);
  return <path d={`M${x + 8} ${y + 26} l16 18 l34 -46`} fill="none" stroke="#2E9B5A" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={100} strokeDashoffset={100 * (1 - k)} />;
};
const Brillo: React.FC<{x: number; y: number; at: number; s?: number}> = ({x, y, at, s = 1}) => {
  const f = useCurrentFrame();
  const k = pop(f, at, 6) * s * (1 + Math.sin((f - at) / 4) * 0.12);
  return <path d="M0 -40 L9 -9 L40 0 L9 9 L0 40 L-9 9 L-40 0 L-9 -9 Z" fill={blanco} stroke={tinta} strokeWidth={5} strokeLinejoin="round" transform={`translate(${x} ${y}) scale(${k})`} />;
};

const DibujoLista: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['Cama y lencería', 'Cocina completa', 'Toallas', 'Wifi y aire'];
  const bob = Math.sin(f / 8) * 6;
  return (
    <>
      <Velocidad color={doradoClaro} />
      <g transform={`translate(0 ${bob}) rotate(-3 440 400)`}>
        <rect x={190} y={95} width={500} height={620} rx={28} fill={dorado} stroke={tinta} strokeWidth={9} />
        <rect x={222} y={160} width={436} height={525} rx={10} fill={blanco} stroke={tinta} strokeWidth={6} />
        <rect x={350} y={70} width={180} height={66} rx={16} fill={morado} stroke={tinta} strokeWidth={7} />
        <text x={440} y={222} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={44} fill={morado}>
          CHECKLIST
        </text>
        {items.map((t, i) => (
          <g key={t}>
            <rect x={250} y={262 + i * 100} width={60} height={60} rx={8} fill={moradoClaro} stroke={tinta} strokeWidth={6} />
            <text x={332} y={305 + i * 100} fontFamily={outfit} fontWeight={600} fontSize={38} fill={tinta}>
              {t}
            </text>
            <Chulo x={250} y={262 + i * 100} at={22 + i * 12} />
          </g>
        ))}
      </g>
      <Brillo x={130} y={180} at={30} />
      <Brillo x={760} y={560} at={50} s={0.8} />
      <Brillo x={120} y={620} at={64} s={0.6} />
    </>
  );
};

const Polaroid: React.FC<{x: number; y: number; r: number; at: number; desde: number; tipo: 0 | 1 | 2}> = ({x, y, r, at, desde, tipo}) => {
  const f = useCurrentFrame();
  const s = pop(f, at, 10);
  const px = interpolate(s, [0, 1], [desde, x]);
  return (
    <g transform={`translate(${px} ${y}) rotate(${r + (1 - s) * 40})`} opacity={s > 0.02 ? 1 : 0}>
      <rect x={-95} y={-105} width={190} height={220} rx={6} fill={blanco} stroke={tinta} strokeWidth={6} />
      <rect x={-78} y={-88} width={156} height={150} fill={tipo === 1 ? moradoClaro : '#7EC8E3'} stroke={tinta} strokeWidth={4} />
      {tipo === 0 && (
        <>
          <circle cx={30} cy={-40} r={22} fill={dorado} stroke={tinta} strokeWidth={4} />
          <path d="M-78 10 Q-40 -5 0 10 T78 10 V62 H-78 Z" fill="#2F7FB8" stroke={tinta} strokeWidth={4} />
        </>
      )}
      {tipo === 1 && (
        <>
          <rect x={-60} y={-10} width={120} height={50} rx={8} fill={blanco} stroke={tinta} strokeWidth={4} />
          <rect x={-60} y={-30} width={36} height={26} rx={6} fill={doradoClaro} stroke={tinta} strokeWidth={4} />
          <rect x={-66} y={36} width={132} height={14} fill={morado} stroke={tinta} strokeWidth={4} />
        </>
      )}
      {tipo === 2 && (
        <>
          <rect x={-78} y={12} width={156} height={50} fill="#58B9D6" stroke={tinta} strokeWidth={4} />
          <path d="M40 60 Q36 -10 48 -50" stroke="#7A5230" strokeWidth={9} fill="none" />
          <path d="M48 -50 q-40 -6 -56 18 M48 -50 q40 -6 52 20 M48 -50 q-10 -30 -40 -36 M48 -50 q14 -30 44 -30" stroke="#2E9B5A" strokeWidth={10} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

const DibujoFotos: React.FC = () => {
  const f = useCurrentFrame();
  const giro = f * 2;
  return (
    <>
      <Velocidad color={doradoClaro} />
      <g transform="rotate(4 440 380)">
        <rect x={300} y={70} width={280} height={560} rx={44} fill={tinta} />
        <rect x={318} y={115} width={244} height={470} rx={18} fill={moradoClaro} />
        <circle cx={440} cy={270} r={92} fill="none" stroke={dorado} strokeWidth={14} strokeDasharray="60 14" transform={`rotate(${giro} 440 270)`} />
        <circle cx={440} cy={270} r={74} fill="#7EC8E3" stroke={tinta} strokeWidth={5} />
        <circle cx={466} cy={242} r={18} fill={dorado} stroke={tinta} strokeWidth={4} />
        <path d="M366 290 Q400 276 440 290 T514 290 V316 Q480 344 440 344 Q400 344 366 316 Z" fill="#2F7FB8" />
        <text x={440} y={415} textAnchor="middle" fontFamily={outfit} fontWeight={600} fontSize={30} fill={tinta}>
          Mi estado
        </text>
        <rect x={350} y={445} width={180} height={18} rx={9} fill={doradoClaro} />
        <rect x={350} y={480} width={130} height={18} rx={9} fill={doradoClaro} />
      </g>
      <Polaroid x={160} y={210} r={-12} at={10} desde={-300} tipo={0} />
      <Polaroid x={720} y={250} r={10} at={18} desde={1200} tipo={1} />
      <Polaroid x={180} y={560} r={8} at={26} desde={-300} tipo={2} />
    </>
  );
};

const DibujoUnico: React.FC = () => {
  const f = useCurrentFrame();
  const pulso = (f % 24) / 24;
  const s = pop(f, 16, 7);
  return (
    <>
      <Velocidad color={doradoClaro} cx={620} cy={360} />
      {/* megáfono */}
      <g transform={`rotate(-14 230 420) translate(${Math.sin(f / 3) * 3} 0)`}>
        <path d="M110 380 L300 290 L300 560 L110 470 Z" fill={blanco} stroke={tinta} strokeWidth={9} strokeLinejoin="round" />
        <rect x={60} y={385} width={60} height={80} rx={10} fill={morado} stroke={tinta} strokeWidth={8} />
        <rect x={150} y={470} width={40} height={110} rx={10} fill={morado} stroke={tinta} strokeWidth={8} />
        <rect x={292} y={280} width={34} height={290} rx={14} fill={dorado} stroke={tinta} strokeWidth={8} />
        {[0, 1, 2].map((i) => {
          const k = (pulso + i / 3) % 1;
          return <path key={i} d={`M${350 + k * 120} ${320 - k * 60} Q${400 + k * 150} 425 ${350 + k * 120} ${530 + k * 60}`} fill="none" stroke={tinta} strokeWidth={10} strokeLinecap="round" opacity={1 - k} />;
        })}
      </g>
      {/* la estrella: lo que hace único tu alojamiento */}
      <g transform={`translate(640 380) scale(${s}) rotate(${Math.sin(f / 9) * 6})`}>
        <path d="M0 -170 L45 -55 L165 -52 L72 22 L105 140 L0 72 L-105 140 L-72 22 L-165 -52 L-45 -55 Z" fill={dorado} stroke={tinta} strokeWidth={10} strokeLinejoin="round" />
        <text y={34} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={40} fill={tinta}>
          ÚNICO
        </text>
      </g>
      <Brillo x={790} y={150} at={30} s={0.8} />
      <Brillo x={480} y={640} at={42} s={0.7} />
    </>
  );
};

const DibujoCasa: React.FC = () => {
  const f = useCurrentFrame();
  const abre = interpolate(f, [12, 40], [0, 1], {...clamp});
  return (
    <>
      {/* cielo de tarde en Santa Marta */}
      <rect x={0} y={0} width={880} height={780} fill={doradoClaro} />
      <circle cx={680} cy={330} r={110} fill={dorado} stroke={tinta} strokeWidth={8} />
      <rect x={0} y={360} width={880} height={420} fill="#2F7FB8" stroke={tinta} strokeWidth={8} />
      <path d={`M0 420 Q60 ${405 + Math.sin(f / 6) * 6} 120 420 T240 420 T360 420`} stroke={blanco} strokeWidth={6} fill="none" opacity={0.7} />
      <path d={`M560 470 Q620 ${455 + Math.sin(f / 6 + 1) * 6} 680 470 T800 470`} stroke={blanco} strokeWidth={6} fill="none" opacity={0.7} />
      {/* palma */}
      <g transform={`rotate(${Math.sin(f / 12) * 3} 120 760)`}>
        <path d="M120 780 Q100 500 150 300" stroke="#7A5230" strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M150 300 q-90 -10 -130 60 M150 300 q90 -20 140 40 M150 300 q-40 -70 -120 -80 M150 300 q40 -80 130 -70 M150 300 q0 -60 10 -110" stroke="#2E9B5A" strokeWidth={22} fill="none" strokeLinecap="round" />
      </g>
      {/* la puerta que se abre */}
      <rect x={330} y={190} width={260} height={480} fill={blanco} stroke={tinta} strokeWidth={10} />
      <rect x={345} y={205} width={230} height={465} fill={doradoClaro} />
      <path d="M345 670 L575 670 L640 780 L280 780 Z" fill={dorado} opacity={0.55 * abre} />
      <g transform={`translate(345 205) scale(${1 - abre * 0.8} 1)`}>
        <rect width={230} height={465} fill={morado} stroke={tinta} strokeWidth={8} />
        <circle cx={196} cy={240} r={13} fill={dorado} stroke={tinta} strokeWidth={4} />
      </g>
      {/* tapete y maleta */}
      <rect x={300} y={690} width={320} height={60} rx={10} fill={morado} stroke={tinta} strokeWidth={7} />
      <text x={460} y={733} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={34} fill={dorado}>
        BIENVENIDOS
      </text>
      <g transform={`translate(${interpolate(f, [0, 30], [-200, 0], clamp)} 0)`}>
        <rect x={650} y={560} width={130} height={170} rx={16} fill={dorado} stroke={tinta} strokeWidth={8} />
        <path d="M690 560 v-30 h50 v30" stroke={tinta} strokeWidth={8} fill="none" />
        <circle cx={672} cy={738} r={10} fill={tinta} />
        <circle cx={758} cy={738} r={10} fill={tinta} />
      </g>
      {/* corazones que suben */}
      {[0, 1, 2].map((i) => {
        const k = ((f - 30 - i * 14) % 60) / 60;
        if (f < 30 + i * 14) return null;
        return (
          <path
            key={i}
            d="M0 12 C-30 -10 -18 -36 0 -20 C18 -36 30 -10 0 12 Z"
            fill="#E0457B"
            stroke={tinta}
            strokeWidth={4}
            transform={`translate(${420 + i * 50 + Math.sin(k * 6 + i) * 20} ${520 - k * 360}) scale(${1.4 - k * 0.4})`}
            opacity={1 - k}
          />
        );
      })}
    </>
  );
};

const DibujoRapido: React.FC = () => {
  const f = useCurrentFrame();
  const a = pop(f, 12, 10);
  const b = pop(f, 30, 10);
  const aguja = f * 9;
  return (
    <>
      <Velocidad color={doradoClaro} cx={440} cy={380} />
      {/* celular con el chat */}
      <g transform="rotate(-4 420 390)">
        <rect x={250} y={60} width={340} height={640} rx={48} fill={tinta} />
        <rect x={270} y={110} width={300} height={550} rx={20} fill={moradoClaro} />
        <rect x={270} y={110} width={300} height={70} rx={20} fill={morado} />
        <text x={420} y={156} textAnchor="middle" fontFamily={outfit} fontWeight={600} fontSize={28} fill={blanco}>
          Huésped
        </text>
        <g transform={`translate(284 220) scale(${a})`}>
          <rect width={262} height={84} rx={18} fill={blanco} stroke={tinta} strokeWidth={5} />
          <text x={18} y={52} fontFamily={outfit} fontWeight={600} fontSize={28} fill={tinta}>
            ¿Está disponible?
          </text>
        </g>
        <g transform={`translate(296 340) scale(${b})`}>
          <rect width={262} height={84} rx={18} fill={dorado} stroke={tinta} strokeWidth={5} />
          <text x={20} y={52} fontFamily={outfit} fontWeight={600} fontSize={28} fill={tinta}>
            ¡Sí! Te cuento...
          </text>
        </g>
      </g>
      {/* cronómetro */}
      <g transform={`translate(720 540) rotate(${Math.sin(f / 2) * 4})`}>
        <rect x={-22} y={-110} width={44} height={30} rx={8} fill={morado} stroke={tinta} strokeWidth={6} />
        <circle r={95} fill={blanco} stroke={tinta} strokeWidth={9} />
        <circle r={8} fill={tinta} />
        <line x1={0} y1={0} x2={0} y2={-70} stroke="#E0457B" strokeWidth={9} strokeLinecap="round" transform={`rotate(${aguja})`} />
      </g>
      {/* rayo */}
      <path d="M150 470 L230 330 L200 420 L270 410 L170 590 L205 480 Z" fill={dorado} stroke={tinta} strokeWidth={7} strokeLinejoin="round" transform={`scale(${pop(f, 20, 7)})`} style={{transformOrigin: '210px 460px'}} />
      <Brillo x={130} y={640} at={40} s={0.7} />
    </>
  );
};

const DibujoResenas: React.FC = () => {
  const f = useCurrentFrame();
  const estrella = 'M0 -50 L13 -16 L48 -15 L21 6 L30 40 L0 20 L-30 40 L-21 6 L-48 -15 L-13 -16 Z';
  const s = pop(f, 6, 11);
  return (
    <>
      <Velocidad color={doradoClaro} cx={440} cy={420} />
      {/* globo de la anfitriona */}
      <g transform={`translate(400 170) scale(${s})`}>
        <rect x={-300} y={-80} width={560} height={130} rx={30} fill={blanco} stroke={tinta} strokeWidth={8} />
        <path d="M-40 48 L-10 110 L20 48" fill={blanco} stroke={tinta} strokeWidth={8} strokeLinejoin="round" />
        <rect x={-36} y={40} width={52} height={14} fill={blanco} />
        <text x={-20} y={8} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={42} fill={morado}>
          ¿Nos dejas tu reseña?
        </text>
      </g>
      {/* tarjeta con estrellas que se van llenando */}
      <g transform="rotate(-3 440 430)">
        <rect x={110} y={330} width={660} height={200} rx={26} fill={blanco} stroke={tinta} strokeWidth={9} />
        {[0, 1, 2, 3, 4].map((i) => {
          const k = pop(f, 24 + i * 7, 7);
          return (
            <g key={i} transform={`translate(${190 + i * 125} 432)`}>
              <path d={estrella} fill={moradoClaro} stroke={tinta} strokeWidth={6} strokeLinejoin="round" />
              <path d={estrella} fill={dorado} stroke={tinta} strokeWidth={6} strokeLinejoin="round" transform={`scale(${k})`} />
            </g>
          );
        })}
      </g>
      {/* corazones de recomendación */}
      {[0, 1, 2, 3].map((i) => {
        if (f < 60 + i * 8) return null;
        const k = ((f - 60 - i * 8) % 50) / 50;
        return (
          <path
            key={i}
            d="M0 12 C-30 -10 -18 -36 0 -20 C18 -36 30 -10 0 12 Z"
            fill="#E0457B"
            stroke={tinta}
            strokeWidth={4}
            transform={`translate(${200 + i * 160 + Math.sin(k * 6 + i) * 16} ${700 - k * 160}) scale(${1.3 - k * 0.3})`}
            opacity={1 - k}
          />
        );
      })}
      <Brillo x={90} y={300} at={50} s={0.7} />
      <Brillo x={800} y={600} at={58} s={0.8} />
    </>
  );
};

/* ---- escenas ---- */
const Portada: React.FC<{d: Datos}> = ({d}) => {
  const f = useCurrentFrame();
  const a = pop(f, 4);
  const b = pop(f, 14, 7);
  const c = pop(f, 26, 12);
  return (
    <AbsoluteFill style={{transform: `translate(${sacudida(f, 16)}px, 0)`}}>
      <Trama color="#4A2D80" fondo={morado} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Velocidad color="#4A2D80" cx={540} cy={860} n={34} />
      </svg>
      {/* confeti */}
      {Array.from({length: 26}).map((_, i) => {
        const y = ((f * (5 + (i % 4)) + i * 137) % 2100) - 120;
        return <div key={i} style={{position: 'absolute', left: (i * 97) % 1040, top: y, width: 22, height: 34, background: i % 3 ? dorado : blanco, transform: `rotate(${f * 6 + i * 40}deg)`, border: `3px solid ${tinta}`}} />;
      })}
      <div style={{position: 'absolute', left: 90, right: 90, top: 250, transform: `translateY(${(1 - a) * -400}px) rotate(-3deg)`, background: blanco, border: `8px solid ${tinta}`, borderRadius: 24, padding: '24px 30px', boxShadow: `10px 10px 0 ${dorado}`, fontFamily: ESTILO.texto, fontWeight: 600, fontSize: 52, textAlign: 'center', color: morado}}>
        {d.etiqueta}
        <div style={{position: 'absolute', left: 120, bottom: -52, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: `52px solid ${tinta}`}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', transform: `scale(${b}) rotate(${-6 + Math.sin(f / 6) * 2}deg)`}}>
        <svg viewBox="0 0 100 100" width={720} height={720} style={{overflow: 'visible'}}>
          <polygon points={estrella(16)} fill={tinta} transform="translate(2.5 3)" />
          <polygon points={estrella(16)} fill={dorado} stroke={tinta} strokeWidth={1.8} strokeLinejoin="round" />
          <text x={50} y={50} textAnchor="middle" fontFamily={fraunces} fontWeight={900} fontSize={19} fill={tinta}>
            {d.grito ?? '4 TIPS'}
          </text>
          <text x={50} y={64} textAnchor="middle" fontFamily={ESTILO.texto} fontWeight={600} fontSize={7.2} fill={tinta}>
            para esta temporada
          </text>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 1290, transform: `translateY(${(1 - c) * 600}px)`, fontFamily: fraunces, fontWeight: 900, fontSize: 92, lineHeight: 1.02, textAlign: 'center', color: blanco, textShadow: `6px 6px 0 ${tinta}`}}>
        {d.texto}
      </div>
    </AbsoluteFill>
  );
};
const estrella = (n: number) =>
  Array.from({length: n * 2})
    .map((_, i) => {
      const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 34 : 50;
      return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`;
    })
    .join(' ');

const tip = (Dibujo: React.FC, fondo: string, gx = 880, gy = 360): React.FC<{d: Datos}> =>
  function Tip({d}) {
    return (
      <AbsoluteFill>
        <Trama color={dorado} fondo={moradoClaro} op={0.35} />
        <Vineta fondo={fondo}>
          <Dibujo />
        </Vineta>
        {d.etiqueta && <Etiqueta texto={d.etiqueta} />}
        {d.grito && <Grito texto={d.grito} x={gx} y={gy} />}
        <Leyenda titulo={d.texto} nota={d.nota} />
      </AbsoluteFill>
    );
  };

const Cierre: React.FC<{d: Datos}> = ({d}) => {
  const f = useCurrentFrame();
  const a = pop(f, 2, 10);
  const b = pop(f, 14);
  const c = pop(f, 24, 12);
  const latido = 1 + Math.max(0, Math.sin((f - 40) / 6)) * 0.04 * (f > 40 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Trama color="#4A2D80" fondo={ESTILO.moradoLogo} />
      <div style={{position: 'absolute', left: 120, right: 120, top: 210, transform: `scale(${b}) rotate(-3deg)`, background: blanco, border: `8px solid ${tinta}`, borderRadius: 30, padding: '22px 20px', boxShadow: `10px 10px 0 ${dorado}`, fontFamily: fraunces, fontWeight: 900, fontSize: 70, textAlign: 'center', color: morado}}>
        {d.texto}
        <div style={{position: 'absolute', right: 150, bottom: -56, width: 0, height: 0, borderLeft: '32px solid transparent', borderRight: '32px solid transparent', borderTop: `56px solid ${tinta}`}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', transform: `scale(${a})`}}>
        <Img src={staticFile('img/logo.jpeg')} style={{width: 600, borderRadius: 40, border: `8px solid ${dorado}`, boxShadow: `16px 16px 0 ${ESTILO.tinta}`}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', transform: `translateY(${(1 - c) * 500}px)`}}>
        <div style={{fontFamily: ESTILO.texto, fontWeight: 600, fontSize: 50, color: blanco}}>{d.nota ?? 'Escríbeme por WhatsApp'}</div>
        <div style={{display: 'inline-block', marginTop: 24, padding: '18px 40px', background: dorado, border: `8px solid ${tinta}`, borderRadius: 999, boxShadow: `10px 10px 0 ${tinta}`, transform: `scale(${latido}) rotate(-2deg)`, fontFamily: fraunces, fontWeight: 900, fontSize: 76, color: tinta}}>
          +57 304 673 6241
        </div>
        <div style={{marginTop: 50, fontFamily: ESTILO.texto, fontWeight: 600, fontSize: 54, color: ESTILO.doradoClaro}}>77rentals.com</div>
        <div style={{marginTop: 16, fontFamily: ESTILO.texto, fontWeight: 500, fontSize: 40, color: blanco}}>{d.grito ?? 'Claudia · 77Rentals'}</div>
      </div>
    </AbsoluteFill>
  );
};

/** biblioteca de escenas del Estilo Cómic */
export const ESCENAS_COMIC: Record<string, React.FC<{d: Datos}>> = {
  portada: Portada,
  equipado: tip(DibujoLista, '#FFF8E6'),
  fotos: tip(DibujoFotos, '#FFF8E6'),
  unico: tip(DibujoUnico, '#FFF8E6'),
  encasa: tip(DibujoCasa, doradoClaro),
  rapido: tip(DibujoRapido, '#FFF8E6'),
  resenas: tip(DibujoResenas, '#FFF8E6'),
  cierre: Cierre,
};

/* ---- barrido diagonal entre escenas ---- */
const Barrido: React.FC = () => {
  const f = useCurrentFrame();
  const n = ESTILO.barrido;
  const x = interpolate(f, [0, n], [-2600, 2600]);
  const banda = (dx: number, color: string, dots?: boolean) => (
    <div style={{position: 'absolute', left: -660 + x + dx, top: -400, width: 2400, height: 2720, transform: 'rotate(-14deg)', background: color, borderLeft: `14px solid ${tinta}`, borderRight: `14px solid ${tinta}`, backgroundImage: dots ? `radial-gradient(#4A2D80 22%, transparent 25%)` : undefined, backgroundSize: '30px 30px'}} />
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {banda(-260, morado, true)}
      {banda(0, dorado)}
    </AbsoluteFill>
  );
};

/* ---- motor ---- */
const linea = (h: Historia) => {
  let at = 0;
  return h.escenas.map((e, i) => {
    const Comp = ESCENAS_COMIC[e.escena];
    if (!Comp) throw new Error(`Escena desconocida en "${h.id}": ${e.escena}`);
    // con voz, la escena dura al menos lo que dura su frase (más un respiro)
    const voz = vozDe(h, i, e.texto);
    const conVoz = voz ? VOZ_INICIO + Math.ceil((voz.dur + 0.5) * FPS) : 0;
    const dur = Math.max(Math.round((e.segundos ?? 5) * FPS), conVoz);
    const s = {from: at, dur, i, Comp, e, voz};
    at += dur;
    return s;
  });
};
export const framesComic = (h: Historia) => linea(h).reduce((a, s) => a + s.dur, 0);

export const Comic: React.FC<{historia: Historia}> = ({historia: h}) => {
  const {durationInFrames} = useVideoConfig();
  const musica = h.musica !== false && getStaticFiles().some((s) => s.name === 'music.mp3');
  const ls = linea(h);
  const v = tieneVoz(h) ? 0.12 : 0.4; // la música baja cuando habla la voz
  const half = ESTILO.barrido / 2;
  return (
    <AbsoluteFill style={{background: moradoClaro}}>
      {ls.map(({from, dur, i, Comp, e, voz}) => (
        <Sequence key={i} from={from} durationInFrames={dur}>
          <Comp d={e} />
          {voz && (
            <Sequence from={VOZ_INICIO}>
              <Narracion id={h.id} i={i} />
            </Sequence>
          )}
        </Sequence>
      ))}
      {ls.slice(1).map(({from, i}) => (
        <Sequence key={`b${i}`} from={from - half} durationInFrames={ESTILO.barrido}>
          <Barrido />
        </Sequence>
      ))}
      {musica && <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 15, durationInFrames - 45, durationInFrames], [0, v, v, 0], clamp)} />}
    </AbsoluteFill>
  );
};
