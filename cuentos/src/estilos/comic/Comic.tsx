/* ESTILO CÓMIC 77Rentals: viñetas de cómic con muñequitos animados, apartamentos turísticos
   frente al mar, globos de diálogo y un recuadro de texto que se enciende con la voz.
   Sigue brand/BRAND.md: morado #341D63, dorado #CBA54D, blanco, Fraunces en títulos.
   Todo se dibuja con código (SVG); el logo es el original (public/img/logo.jpeg). */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, continueRender, delayRender, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {baloo, bangers, hand, outfit, pacifico, playfair} from '../../fuentes';
import {Narracion, VOZ_INICIO, momentoPalabra, tieneVoz, vozDe, type LineaVoz} from '../../motor/voz';
import type {Historia} from '../../historias/tipos';

const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ESTILO = {
  morado: '#341D63',
  moradoOscuro: '#251547',
  moradoClaro: '#F1EEF6',
  dorado: '#CBA54D',
  doradoClaro: '#E0C585',
  blanco: '#FFFFFF',
  tinta: '#251547',
  apagado: '#B8B0C8',
  mar: '#3FA7C9',
  marOscuro: '#2A86A8',
  arena: '#F3DDB0',
  cielo: '#CBEAF6',
  piel1: '#E9B796',
  piel2: '#C98B62',
  pelo: '#3B2416',
  entrada: 14, // frames que tarda la viñeta nueva en deslizarse
  porPalabra: 0.27,
};
const E = ESTILO;
const INK = {stroke: E.tinta, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ================= piezas de dibujo (coordenadas de la viñeta: 940 x 700) ================= */
const parpadea = (f: number, desfase = 0) => ((f + desfase) % 96 < 4 ? 1 : 9);

type Pose = {f: number; x: number; y: number; s?: number; celular?: boolean; shock?: boolean; saluda?: boolean; habla?: boolean; salta?: boolean; señala?: boolean; brazosArriba?: boolean; mano?: 'llaves' | 'none'; espejo?: boolean; desfase?: number};

/* Claudia: pelo rubio y crespo, blazer morado con blusa blanca y pantalón de vestir. */
const TRAJE = '#FBF8F2';
const TRAJE_SOLAPA = '#E8DFCC';
const OJOS = '#8F8A3C'; // hazel: verde oliva por fuera
const OJOS_CENTRO = '#8E5E2C'; // café por dentro
const PELO_RAIZ = '#8B6A47'; // raíz castaña clara
const PELO_MEDIO = '#C9A66E';
const PELO_PUNTAS = '#EBD39A'; // puntas rubias
const PELO_MECHA = '#F4E4B4';
const PELO_LINEA = '#7A5A35';
/* Crespos: color según la altura (raíz castaña arriba, rubio abajo) */
const mezcla = (a: string, b: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * t).toString(16).padStart(2, '0')).join('');
};
const colorCrespo = (y: number) => {
  const t = Math.min(1, Math.max(0, (y + 300) / 160));
  return t < 0.35 ? mezcla(PELO_RAIZ, PELO_MEDIO, t / 0.35) : mezcla(PELO_MEDIO, PELO_PUNTAS, (t - 0.35) / 0.65);
};
// [x, y, radio] de un solo lado (x negativo); se reflejan al otro lado
const CRESPOS_ATRAS: [number, number, number][] = [
  [-22, -306, 11], [-44, -300, 12], [-64, -286, 13], [-78, -264, 13], [-86, -240, 13], [-88, -216, 13],
  [-92, -192, 13], [-94, -168, 13], [-88, -148, 12], [-74, -140, 11], [-60, -142, 9],
];
const CRESPOS_FRENTE: [number, number, number][] = [
  [-10, -300, 8], [-28, -298, 9], [-46, -288, 10], [-58, -270, 10], [-64, -250, 10], [-66, -228, 10],
  [-62, -206, 10], [-62, -186, 10], [-64, -166, 10], [-56, -150, 9], [-44, -146, 8], [-46, -238, 7], [-48, -204, 7], [-42, -168, 7],
];
const Crespo: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={colorCrespo(y)} stroke={PELO_LINEA} strokeWidth={2.5} />
    <path d={`M${x - r * 0.45},${y + r * 0.1} a${r * 0.45},${r * 0.45} 0 1 1 ${r * 0.5},${r * 0.35}`} fill="none" stroke={PELO_LINEA} strokeWidth={1.8} strokeLinecap="round" opacity={0.75} />
  </g>
);
const Crespos: React.FC<{lista: [number, number, number][]}> = ({lista}) => (
  <>
    {lista.flatMap(([x, y, r], i) => [<Crespo key={`i${i}`} x={x} y={y} r={r} />, <Crespo key={`d${i}`} x={-x} y={y} r={r} />])}
  </>
);

const Claudia: React.FC<Pose> = ({f, x, y, s = 1, celular, shock, saluda, habla, salta, señala, brazosArriba, espejo, desfase = 0}) => {
  const dy = salta ? -Math.abs(Math.sin((f + desfase) / 6)) * 26 : Math.sin((f + desfase) / 14) * 3;
  const brazoD = celular ? -150 : brazosArriba ? -150 + Math.sin(f / 4) * 12 : saluda ? -140 + Math.sin(f / 4) * 22 : señala ? -95 : 12;
  const brazoI = shock ? 150 + Math.sin(f / 3) * 4 : brazosArriba ? 150 - Math.sin(f / 4) * 12 : -12;
  const boca = habla ? 3 + Math.abs(Math.sin(f / 2.6)) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${espejo ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={50} ry={9} fill="#000" opacity={0.12} />
      {/* pantalón de vestir y zapatos */}
      <path d="M-34,-92 L-30,-4 L-6,-4 L-2,-60 L2,-60 L6,-4 L30,-4 L34,-92 Z" fill={TRAJE} {...INK} />
      <path d="M-34,0 L-6,0 L-6,-8 Q-22,-14 -34,-8 Z" fill={E.dorado} {...INK} strokeWidth={3} />
      <path d="M34,0 L6,0 L6,-8 Q22,-14 34,-8 Z" fill={E.dorado} {...INK} strokeWidth={3} />
      {/* rizos de atrás */}
      <defs>
        <linearGradient id="peloClaudia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PELO_RAIZ} />
          <stop offset="0.35" stopColor={PELO_MEDIO} />
          <stop offset="1" stopColor={PELO_PUNTAS} />
        </linearGradient>
      </defs>
      <path d="M0,-306 C-62,-308 -86,-262 -84,-226 C-84,-206 -92,-192 -86,-178 C-98,-168 -94,-148 -80,-144 Q-74,-130 -60,-140 L60,-140 Q74,-130 80,-144 C94,-148 98,-168 86,-178 C92,-192 84,-206 84,-226 C86,-262 62,-308 0,-306 Z" fill="url(#peloClaudia)" stroke={PELO_LINEA} strokeWidth={3.5} strokeLinejoin="round" />
      <Crespos lista={CRESPOS_ATRAS} />
      {[1, -1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`} fill="none" strokeLinecap="round">
          {/* crespos al final */}
          <path d="M-84,-170 c-10,2 -10,16 0,16 c7,0 8,-9 2,-10" stroke={PELO_LINEA} strokeWidth={2.5} />
          <path d="M-74,-152 c-9,2 -9,14 0,14 c6,0 7,-8 2,-9" stroke={PELO_LINEA} strokeWidth={2.5} />
          <path d="M-80,-196 q-8,8 -2,18" stroke={PELO_MECHA} strokeWidth={3.5} opacity={0.85} />
        </g>
      ))}
      {/* brazo izquierdo: manga del blazer y mano */}
      <g transform={`rotate(${brazoI} -40 -160)`}>
        <rect x={-54} y={-164} width={24} height={70} rx={11} fill={TRAJE} {...INK} />
        <circle cx={-42} cy={-88} r={10} fill={E.piel1} {...INK} strokeWidth={3} />
      </g>
      {/* blusa blanca y blazer morado */}
      <path d="M-40,-174 Q0,-184 40,-174 L36,-88 L-36,-88 Z" fill={E.morado} {...INK} />
      <path d="M-16,-176 Q0,-160 16,-176" fill="none" stroke={E.dorado} strokeWidth={4} />
      <circle cx={0} cy={-164} r={5} fill={E.dorado} stroke={E.tinta} strokeWidth={1.5} />
      <path d="M-42,-174 L-14,-174 L0,-128 L0,-86 L-40,-86 Q-46,-130 -42,-174 Z" fill={TRAJE} {...INK} />
      <path d="M42,-174 L14,-174 L0,-128 L0,-86 L40,-86 Q46,-130 42,-174 Z" fill={TRAJE} {...INK} />
      <path d="M-14,-174 L-4,-150 L-18,-146 Z M14,-174 L4,-150 L18,-146 Z" fill={TRAJE_SOLAPA} stroke={E.tinta} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M-38,-92 L38,-92" stroke={E.dorado} strokeWidth={5} />
      <circle cx={-8} cy={-114} r={4.5} fill={E.dorado} stroke={E.tinta} strokeWidth={1.5} />
      {/* chaqueta de 77Rentals: logo original pequeñito y el nombre "Clau" al lado derecho del pecho */}
      <defs>
        <clipPath id="parcheLogo"><rect x={-40} y={-140} width={24} height={24} rx={5} /></clipPath>
      </defs>
      <image href={staticFile('img/logo.jpeg')} x={-40} y={-140} width={24} height={24} preserveAspectRatio="xMidYMid slice" clipPath="url(#parcheLogo)" />
      <rect x={-40} y={-140} width={24} height={24} rx={5} fill="none" stroke={E.dorado} strokeWidth={1.6} />
      <text x={-27} y={-101} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={13} fill={E.morado}>Clau</text>
      {/* brazo derecho */}
      <g transform={`rotate(${brazoD} 40 -160)`}>
        <rect x={30} y={-164} width={24} height={70} rx={11} fill={TRAJE} {...INK} />
        <circle cx={42} cy={-88} r={10} fill={E.piel1} {...INK} strokeWidth={3} />
        {celular && <rect x={30} y={-112} width={22} height={40} rx={5} fill="#2B2B33" stroke={E.tinta} strokeWidth={2.5} />}
      </g>
      <rect x={-11} y={-188} width={22} height={18} fill={E.piel1} {...INK} />
      <circle cx={0} cy={-238} r={60} fill={E.piel1} {...INK} />
      {/* pelo largo partido por la mitad: raíz castaña, mechas rubias y ondas sueltas que caen sobre los hombros */}
      {[1, -1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <path d="M-2,-302 C-42,-304 -68,-278 -68,-240 C-68,-216 -60,-200 -64,-186 C-72,-172 -64,-154 -66,-148 C-62,-136 -50,-136 -46,-146 C-38,-140 -30,-150 -37,-160 C-45,-172 -40,-192 -45,-214 C-50,-240 -36,-272 -2,-286 Z" fill="url(#peloClaudia)" stroke={PELO_LINEA} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M-22,-292 C-48,-280 -56,-252 -55,-228 C-54,-210 -50,-198 -52,-186" fill="none" stroke={PELO_MECHA} strokeWidth={4} strokeLinecap="round" opacity={0.9} />
          <path d="M-40,-262 C-58,-240 -60,-216 -57,-202" fill="none" stroke={PELO_RAIZ} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
          {/* puntas crespas */}
          <path d="M-60,-176 c-9,1 -10,14 -1,15 c6,0 7,-8 2,-9" fill="none" stroke={PELO_LINEA} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M-48,-160 c-8,1 -8,12 0,12 c5,0 6,-7 1,-8" fill="none" stroke={PELO_LINEA} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M-56,-196 q-7,7 -1,15" fill="none" stroke={PELO_MECHA} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      <Crespos lista={CRESPOS_FRENTE} />
      <path d="M0,-306 L0,-290" stroke={PELO_LINEA} strokeWidth={3} strokeLinecap="round" />
      {shock ? (
        [-22, 22].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={-231} rx={12} ry={13} fill="#fff" stroke={E.tinta} strokeWidth={2.5} />
            <circle cx={ex} cy={-230} r={3.6} fill={E.tinta} />
          </g>
        ))
      ) : parpadea(f, desfase) > 1 ? (
        [-22, 22].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={-230} rx={9} ry={10} fill="#fff" stroke={E.tinta} strokeWidth={2.5} />
            <circle cx={ex} cy={-229} r={6.8} fill={OJOS} stroke="#5F6E22" strokeWidth={1.2} />
            <circle cx={ex} cy={-229} r={4.6} fill={OJOS_CENTRO} />
            <circle cx={ex} cy={-229} r={2.6} fill={E.tinta} />
            <circle cx={ex + 2.5} cy={-232} r={1.8} fill="#fff" />
          </g>
        ))
      ) : (
        <path d="M-31,-230 L-13,-230 M13,-230 L31,-230" stroke={E.tinta} strokeWidth={3.5} strokeLinecap="round" />
      )}
      <path d={shock ? 'M-34,-254 Q-22,-264 -10,-256 M10,-256 Q22,-264 34,-254' : 'M-33,-244 Q-22,-251 -11,-245 M11,-245 Q22,-251 33,-244'} fill="none" stroke="#5E4016" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-38} cy={-210} r={9} fill="#F4A3A8" opacity={0.75} />
      <circle cx={38} cy={-210} r={9} fill="#F4A3A8" opacity={0.75} />
      {shock ? <ellipse cx={0} cy={-200} rx={10} ry={13} fill="#B0384A" stroke={E.tinta} strokeWidth={3} /> : habla ? <ellipse cx={0} cy={-202} rx={11} ry={boca} fill="#B0384A" stroke={E.tinta} strokeWidth={3} /> : <path d="M-15,-206 Q0,-192 15,-206" fill="none" stroke="#B0384A" strokeWidth={5} strokeLinecap="round" />}
      {[-60, 60].map((ex) => (
        <g key={ex} transform={`rotate(${Math.sin((f + desfase) / 9) * 8} ${ex} -220)`}>
          <circle cx={ex} cy={-218} r={2.6} fill={E.dorado} stroke={E.tinta} strokeWidth={1} />
          <circle cx={ex} cy={-210} r={5.5} fill="none" stroke={E.tinta} strokeWidth={4} />
          <circle cx={ex} cy={-210} r={5.5} fill="none" stroke={E.dorado} strokeWidth={2.4} />
        </g>
      ))}
    </g>
  );
};

/** Kira: la chihuahua blanca y chiquita de Claudia, con su aura amarilla de angelita.
    Anda suelta por toda la viñeta y en cada escena hace algo distinto (guion). */
type GuionKira = 'feliz' | 'sorprendida' | 'corre' | 'osito' | 'bebe' | 'camita' | 'boca-arriba' | 'olfatea' | 'mira-y-se-echa' | 'salta' | 'cruza-y-se-sienta' | 'descansa';
type EstadoKira = {bebe?: boolean; x: number; mira: number; camina?: boolean; rapido?: boolean; alto?: number; rot?: number; patalea?: boolean; sentada?: boolean; echada?: number; cabeza?: number; orejas?: number};
const suave = {...clamp, easing: Easing.inOut(Easing.sin)};

/* mira: -1 = mira a la derecha, 1 = a la izquierda. orejas: 1 = paradas, 0 = caídas. echada: 0..1 */
const estadoKira = (g: GuionKira, f: number): EstadoKira => {
  const L = (v: number, a: number[], b: number[]) => interpolate(v, a, b, suave);
  switch (g) {
    case 'feliz': {
      // contenta: sentadita moviendo la cola y dando brinquitos
      const p = f % 50;
      return {x: 840, mira: 1, sentada: p >= 18, alto: p < 18 ? Math.sin((p / 18) * Math.PI) * 16 : 0, orejas: 1, rapido: true};
    }
    case 'sorprendida': {
      // brinca del susto y se queda sentadita, con las orejas paradas, mirando a Clau
      const brinco = f > 8 && f < 30 ? Math.sin(((f - 8) / 22) * Math.PI) * 30 : 0;
      return {x: 850, mira: 1, sentada: brinco === 0, alto: brinco, orejas: 1, cabeza: Math.sin(f / 7) * 8};
    }
    case 'corre': {
      // corre por toda la playa de un lado al otro, feliz
      const t = f / 26;
      return {x: 470 + Math.sin(t) * 390, mira: Math.cos(t) > 0 ? -1 : 1, camina: true, rapido: true, alto: Math.abs(Math.sin(f / 2.4)) * 9, orejas: 1};
    }
    case 'osito': {
      // boca arriba jugando con su osito rosado; a ratos se voltea, lo huele y vuelve a jugar
      const p = f % 200;
      const rot = p < 130 ? 180 + Math.sin(f / 4) * 14 : p < 145 ? L(p, [130, 145], [180, 360]) : p < 185 ? 0 : L(p, [185, 200], [0, 180]);
      return {x: 470, mira: 1, rot, patalea: p < 128, cabeza: p >= 150 && p < 182 ? -22 + Math.sin(f / 2) * 3 : 0, orejas: p >= 145 && p < 185 ? 0.8 : 0};
    }
    case 'bebe': {
      // camina hasta su platico, toma agua, se relame y se sienta a mirar
      const p = f % 260;
      if (p < 70) return {x: L(p, [0, 70], [120, 560]), mira: -1, camina: true, orejas: 0.7};
      if (p < 170) return {x: 560, mira: -1, cabeza: -30 + Math.sin(f / 1.5) * 4, orejas: 0.2, bebe: true};
      if (p < 200) return {x: 560, mira: -1, cabeza: -6, orejas: 0.8};
      return {x: 560, mira: f % 60 < 30 ? 1 : -1, sentada: true, orejas: 1};
    }
    case 'camita': {
      // llega a su camita, da una vueltica y se acuesta a descansar
      const p = Math.min(f, 400);
      if (p < 60) return {x: L(p, [0, 60], [560, 790]), mira: -1, camina: true, orejas: 0.7};
      if (p < 90) return {x: 790, mira: Math.floor(p / 8) % 2 ? 1 : -1, camina: true, orejas: 0.6};
      const echada = L(p, [90, 110], [0, 1]);
      return {x: 790, mira: 1, echada, cabeza: 6, orejas: 0.1};
    }
    case 'boca-arriba': {
      // acostada en su lomo jugando, con las orejas caídas; de vez en cuando se voltea y vuelve
      const p = f % 160;
      const rot = p < 120 ? 180 + Math.sin(f / 4) * 14 : p < 135 ? L(p, [120, 135], [180, 360]) : p < 145 ? 0 : L(p, [145, 160], [0, 180]);
      return {x: 480 + Math.sin(f / 30) * 20, mira: 1, rot, patalea: p < 118, orejas: p >= 133 && p < 147 ? 1 : 0};
    }
    case 'olfatea': {
      // camina despacio por todo el piso oliendo, con las orejas hacia atrás
      const p = f % 260;
      const x = p < 110 ? L(p, [0, 110], [110, 640]) : p < 140 ? 640 : p < 240 ? L(p, [140, 240], [640, 110]) : 110;
      const quieta = (p >= 110 && p < 140) || p >= 240;
      return {x, mira: p < 120 || p >= 250 ? -1 : 1, camina: !quieta, cabeza: quieta ? -26 + Math.sin(f / 2) * 3 : -14, orejas: 0.25};
    }
    case 'mira-y-se-echa': {
      // sentada mirando al fotógrafo con la cabeza ladeada; luego se echa a descansar
      const echada = L(f, [110, 135], [0, 1]);
      return {x: 860, mira: 1, sentada: echada < 0.5, echada, cabeza: echada < 0.5 ? Math.sin(f / 9) * 12 : 0, orejas: f % 70 < 55 && echada < 0.5 ? 1 : 0.1};
    }
    case 'salta': {
      // brinca de alegría alrededor del trofeo
      const t = f / 32;
      return {x: 470 + Math.sin(t) * 230, mira: Math.cos(t) > 0 ? -1 : 1, camina: true, alto: Math.max(0, Math.sin(f / 5)) * 34, orejas: 1};
    }
    case 'cruza-y-se-sienta': {
      // cruza todo el balcón caminando y se sienta entre los dos
      const x = L(f, [0, 140], [60, 880]);
      const vuelve = L(f, [160, 230], [880, 520]);
      if (f < 140) return {x, mira: -1, camina: true, orejas: 0.6};
      if (f < 160) return {x: 880, mira: -1, cabeza: -20, orejas: 0.3};
      if (f < 230) return {x: vuelve, mira: 1, camina: true, orejas: 0.6};
      return {x: 520, mira: f % 60 < 30 ? 1 : -1, sentada: true, orejas: 1};
    }
    default: {
      // descansa echada con la cabecita en las patas; a ratos se acuesta boca arriba
      const p = f % 180;
      const rot = p < 100 ? 0 : p < 115 ? L(p, [100, 115], [0, 180]) : p < 160 ? 180 + Math.sin(f / 4) * 10 : L(p, [160, 175], [180, 360]);
      return {x: 640, mira: 1, echada: rot < 20 || rot > 340 ? 1 : 0, rot, patalea: p >= 115 && p < 160, cabeza: 10, orejas: 0};
    }
  }
};

const Kira: React.FC<{f: number; guion: GuionKira; y: number; s?: number}> = ({f, guion, y, s = 1}) => {
  const k = estadoKira(guion, f);
  const rot = k.rot ?? 0;
  const deEspaldas = rot > 20 && rot < 340;
  const echada = k.echada ?? 0;
  return (
    <g transform={`translate(0 ${y}) scale(${s})`}>
      <g transform={`translate(${k.x / s} 0)`}>
        {guion === 'camita' && <Camita x={790 - k.x} parte="atras" />}
        {guion === 'bebe' && <Platico x={600 - k.x} f={f} bebe={!!k.bebe} />}
        <ellipse cx={0} cy={2} rx={deEspaldas || echada > 0.5 ? 34 : 26 - (k.alto ?? 0) * 0.4} ry={5} fill="#000" opacity={0.1} />
        <g transform={`translate(0 ${-(k.alto ?? 0) - (deEspaldas ? 14 : 0) + echada * 16 - (guion === 'camita' && echada > 0 ? 8 : 0)}) scale(${k.mira} 1) rotate(${rot} 0 -46)`}>
          <CuerpoKira f={f} k={k} />
        </g>
        {guion === 'camita' && <Camita x={790 - k.x} parte="frente" />}
        {guion === 'osito' && <Osito f={f} deEspaldas={deEspaldas} />}
      </g>
    </g>
  );
};

/** El osito rosado de Kira: brinca sobre sus patas cuando juega boca arriba y descansa a su lado cuando se voltea. */
const Osito: React.FC<{f: number; deEspaldas: boolean}> = ({f, deEspaldas}) => {
  const x = deEspaldas ? -6 + Math.sin(f / 7) * 10 : -62;
  const y = deEspaldas ? -78 - Math.abs(Math.sin(f / 7)) * 34 : -14;
  const r = deEspaldas ? Math.sin(f / 7) * 40 : -10;
  const R = '#F4A7C4';
  const O = '#D9779F';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx={0} cy={6} rx={11} ry={13} fill={R} stroke={E.tinta} strokeWidth={2.5} />
      <circle cx={-10} cy={-14} r={5} fill={R} stroke={E.tinta} strokeWidth={2} />
      <circle cx={10} cy={-14} r={5} fill={R} stroke={E.tinta} strokeWidth={2} />
      <circle cx={0} cy={-8} r={10} fill={R} stroke={E.tinta} strokeWidth={2.5} />
      <ellipse cx={0} cy={-5} rx={4.5} ry={3.5} fill="#FBD5E3" />
      <circle cx={0} cy={-6} r={1.6} fill={E.tinta} />
      <circle cx={-4} cy={-10} r={1.4} fill={E.tinta} />
      <circle cx={4} cy={-10} r={1.4} fill={E.tinta} />
      <ellipse cx={-11} cy={4} rx={4} ry={6} fill={O} stroke={E.tinta} strokeWidth={2} />
      <ellipse cx={11} cy={4} rx={4} ry={6} fill={O} stroke={E.tinta} strokeWidth={2} />
      <path d="M-5,2 L5,2" stroke={E.tinta} strokeWidth={1.5} />
    </g>
  );
};

/** El platico de agua de Kira, con su nombre. */
const Platico: React.FC<{x: number; f: number; bebe: boolean}> = ({x, f, bebe}) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-30,-18 L30,-18 L24,0 L-24,0 Z" fill={E.morado} stroke={E.tinta} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={0} cy={-18} rx={30} ry={6} fill="#7CC6E4" stroke={E.tinta} strokeWidth={3} />
    {bebe && <ellipse cx={0} cy={-18} rx={8 + (f % 12)} ry={2 + (f % 12) / 5} fill="none" stroke="#fff" strokeWidth={1.5} opacity={1 - (f % 12) / 12} />}
    {bebe && f % 10 < 5 && <circle cx={-14 + (f % 7)} cy={-30 - (f % 5) * 2} r={2.2} fill="#7CC6E4" />}
    <text x={0} y={-4} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={15} fill={E.doradoClaro}>
      Kira
    </text>
  </g>
);

/** La camita de Kira: cojín rosado con borde morado. Se dibuja en dos partes para que Kira quede adentro. */
const Camita: React.FC<{x: number; parte: 'atras' | 'frente'}> = ({x, parte}) =>
  parte === 'atras' ? (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx={0} cy={-14} rx={62} ry={22} fill="#8E5BB8" stroke={E.tinta} strokeWidth={3} />
      <ellipse cx={0} cy={-12} rx={46} ry={13} fill="#F4A7C4" />
    </g>
  ) : (
    <g transform={`translate(${x} 0)`}>
      <path d="M-62,-14 Q-62,6 0,6 Q62,6 62,-14 Q50,-2 0,-2 Q-50,-2 -62,-14 Z" fill="#8E5BB8" stroke={E.tinta} strokeWidth={3} strokeLinejoin="round" />
      {[-30, 0, 30].map((cx) => (
        <circle key={cx} cx={cx} cy={-1} r={2.5} fill="#F4A7C4" />
      ))}
    </g>
  );

const CuerpoKira: React.FC<{f: number; k: EstadoKira}> = ({f, k}) => {
  const echada = k.echada ?? 0;
  const cola = Math.sin(f / (k.rapido ? 1.6 : k.camina ? 3 : echada ? 6 : 2.2)) * (echada ? 12 : 22);
  const paso = k.camina ? Math.sin(f / (k.rapido ? 1.4 : 2.6)) * (k.rapido ? 30 : 20) : k.patalea ? Math.sin(f / 1.6) * 30 : 0;
  const o = k.orejas ?? 1;
  const cabeza = (k.cabeza ?? 0) + echada * 8;
  return (
    <g transform={k.sentada ? 'rotate(-14 10 0)' : undefined}>
      {[-18, -8, 8, 18].map((lx, i) => (
        <g key={lx} transform={`translate(0 ${-22 * (1 - (1 - echada * 0.75))}) scale(1 ${1 - echada * 0.75})`}>
          <rect x={lx - 3} y={-24} width={6} height={24} rx={3} fill="#fff" stroke={E.tinta} strokeWidth={2.5} transform={`rotate(${i % 2 ? paso : -paso} ${lx} -22)`} />
        </g>
      ))}
      <g transform={`rotate(${cola} 24 -34)`}>
        <path d="M24,-34 Q44,-44 36,-62" fill="none" stroke={E.tinta} strokeWidth={8} strokeLinecap="round" />
        <path d="M24,-34 Q44,-44 36,-62" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      </g>
      <ellipse cx={2} cy={-32} rx={27} ry={15} fill="#fff" stroke={E.tinta} strokeWidth={3} />
      <g transform={`rotate(${cabeza} -14 -48)`}>
        {/* orejas: paradas (o = 1) o caídas hacia los lados (o = 0) */}
        <g transform={`rotate(${(1 - o) * -80} -34 -72)`}>
          <path d="M-34,-66 L-48,-104 L-22,-78 Z" fill="#fff" stroke={E.tinta} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-36,-72 L-44,-96 L-28,-80 Z" fill="#F6C1C7" />
        </g>
        <g transform={`rotate(${(1 - o) * 70} -16 -76)`}>
          <path d="M-12,-74 L-2,-108 L-24,-80 Z" fill="#fff" stroke={E.tinta} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-12,-78 L-5,-100 L-20,-82 Z" fill="#F6C1C7" />
        </g>
        <circle cx={-24} cy={-60} r={19} fill="#fff" stroke={E.tinta} strokeWidth={3} />
        <ellipse cx={-36} cy={-53} rx={9} ry={7} fill="#fff" stroke={E.tinta} strokeWidth={2.5} />
        {echada > 0.5 && !k.patalea && f % 120 < 40 ? (
          <path d="M-35,-63 L-27,-63 M-21,-63 L-13,-63" stroke={E.tinta} strokeWidth={3} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={-31} cy={-63} r={4.5} fill={E.tinta} />
            <circle cx={-17} cy={-63} r={4.5} fill={E.tinta} />
            <circle cx={-30} cy={-64.5} r={1.5} fill="#fff" />
            <circle cx={-16} cy={-64.5} r={1.5} fill="#fff" />
          </>
        )}
        <ellipse cx={-42} cy={-55} rx={3.5} ry={2.5} fill={E.tinta} />
        <circle cx={-14} cy={-52} r={3.5} fill="#F6C1C7" opacity={0.8} />
        {/* aura de angelita */}
        <ellipse cx={-24} cy={-114 + Math.sin(f / 8) * 3} rx={19} ry={6} fill="none" stroke="#FFE45C" strokeWidth={9} opacity={0.35} />
        <ellipse cx={-24} cy={-114 + Math.sin(f / 8) * 3} rx={19} ry={6} fill="none" stroke="#FFD93B" strokeWidth={5} />
      </g>
    </g>
  );
};

const Dueno: React.FC<Pose> = ({f, x, y, s = 1, saluda, habla, salta, brazosArriba, mano, espejo, desfase = 7}) => {
  const dy = salta ? -Math.abs(Math.sin((f + desfase) / 6)) * 30 : Math.sin((f + desfase) / 14) * 3;
  const brazoD = brazosArriba ? -150 + Math.sin(f / 4) * 12 : saluda ? -140 + Math.sin(f / 4) * 22 : mano === 'llaves' ? -60 + Math.sin(f / 8) * 10 : 10;
  const brazoI = brazosArriba ? 150 - Math.sin(f / 4) * 12 : -10;
  const boca = habla ? 3 + Math.abs(Math.sin(f / 2.4)) * 9 : 0;
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${espejo ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={52} ry={9} fill="#000" opacity={0.12} />
      <rect x={-30} y={-80} width={22} height={78} rx={8} fill={E.moradoOscuro} {...INK} />
      <rect x={8} y={-80} width={22} height={78} rx={8} fill={E.moradoOscuro} {...INK} />
      <ellipse cx={-20} cy={-2} rx={17} ry={8} fill="#fff" {...INK} />
      <ellipse cx={20} cy={-2} rx={17} ry={8} fill="#fff" {...INK} />
      <g transform={`rotate(${brazoI} -40 -168)`}>
        <rect x={-54} y={-170} width={22} height={80} rx={10} fill={E.piel2} {...INK} />
      </g>
      <path d="M-50,-74 L-46,-176 Q0,-186 46,-176 L50,-74 Z" fill="#fff" {...INK} />
      <path d="M0,-178 L0,-76" stroke={E.tinta} strokeWidth={3} />
      {[-150, -125, -100].map((cy) => (
        <circle key={cy} cx={8} cy={cy} r={4} fill={E.dorado} />
      ))}
      <g transform={`rotate(${brazoD} 40 -168)`}>
        <rect x={32} y={-170} width={22} height={80} rx={10} fill={E.piel2} {...INK} />
        {mano === 'llaves' && (
          <g transform="translate(43 -84)">
            <circle cx={0} cy={0} r={11} fill="none" stroke={E.dorado} strokeWidth={6} />
            <rect x={-4} y={8} width={8} height={30} fill={E.dorado} />
            <rect x={4} y={26} width={10} height={6} fill={E.dorado} />
          </g>
        )}
      </g>
      <rect x={-12} y={-192} width={24} height={20} fill={E.piel2} {...INK} />
      <circle cx={0} cy={-244} r={60} fill={E.piel2} {...INK} />
      <path d="M-60,-252 Q-58,-312 0,-308 Q58,-312 60,-252 Q40,-280 0,-276 Q-40,-280 -60,-252 Z" fill="#1E1410" {...INK} />
      <ellipse cx={-22} cy={-240} rx={7} ry={parpadea(f, desfase)} fill={E.tinta} />
      <ellipse cx={22} cy={-240} rx={7} ry={parpadea(f, desfase)} fill={E.tinta} />
      <path d="M-34,-258 L-12,-262 M12,-262 L34,-258" {...INK} />
      {habla ? <ellipse cx={0} cy={-208} rx={12} ry={boca} fill="#7A2633" stroke={E.tinta} strokeWidth={3} /> : <path d="M-16,-212 Q0,-196 16,-212" fill="none" {...INK} />}
    </g>
  );
};

const Fotografo: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => {
  const dy = Math.sin(f / 10) * 3;
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={50} ry={9} fill="#000" opacity={0.12} />
      <rect x={-28} y={-78} width={20} height={76} rx={8} fill="#5B6B7A" {...INK} />
      <rect x={8} y={-78} width={20} height={76} rx={8} fill="#5B6B7A" {...INK} />
      <path d="M-48,-74 L-44,-176 Q0,-186 44,-176 L48,-74 Z" fill={E.moradoOscuro} {...INK} />
      <rect x={-12} y={-192} width={24} height={20} fill={E.piel1} {...INK} />
      <circle cx={0} cy={-242} r={58} fill={E.piel1} {...INK} />
      <path d="M-62,-262 Q-60,-310 0,-306 Q60,-310 62,-262 Z" fill={E.dorado} {...INK} />
      <rect x={30} y={-272} width={50} height={14} rx={7} fill={E.dorado} {...INK} />
      <path d="M-16,-210 Q0,-198 16,-210" fill="none" {...INK} />
      {/* cámara delante de la cara */}
      <rect x={-50} y={-268} width={100} height={64} rx={10} fill="#2B2B33" {...INK} />
      <circle cx={0} cy={-236} r={22} fill="#5D6C8A" {...INK} />
      <circle cx={0} cy={-236} r={10} fill="#1A1A22" />
      <rect x={20} y={-282} width={24} height={14} rx={3} fill="#fff" {...INK} strokeWidth={3} />
      <rect x={-64} y={-226} width={20} height={70} rx={10} fill={E.piel1} {...INK} />
      <rect x={44} y={-226} width={20} height={70} rx={10} fill={E.piel1} {...INK} />
    </g>
  );
};

const Globo: React.FC<{x: number; y: number; w: number; lineas: string[]; cola: 'izq' | 'der'; aparece: number; f: number; tam?: number}> = ({x, y, w, lineas, cola, aparece, f, tam = 40}) => {
  const k = interpolate(f, [aparece, aparece + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const h = lineas.length * (tam * 1.15) + 36;
  const cx = cola === 'izq' ? x + w * 0.25 : x + w * 0.75;
  return (
    <g transform={`translate(${x + w / 2} ${y + h}) scale(${k}) translate(${-(x + w / 2)} ${-(y + h)})`}>
      <path d={`M${cx - 22},${y + h - 4} L${cx + (cola === 'izq' ? -34 : 34)},${y + h + 48} L${cx + 22},${y + h - 4} Z`} fill="#fff" {...INK} strokeWidth={5} />
      <rect x={x} y={y} width={w} height={h} rx={34} fill="#fff" {...INK} strokeWidth={5} />
      <rect x={cx - 18} y={y + h - 9} width={36} height={10} fill="#fff" />
      {lineas.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 18 + tam * 0.95 + i * tam * 1.15} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={tam * 1.25} fill={E.morado}>
          {l}
        </text>
      ))}
    </g>
  );
};

const estrella = (n: number, R: number, r: number) =>
  Array.from({length: n * 2}, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const rr = i % 2 ? r : R;
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');

const Explosion: React.FC<{x: number; y: number; R: number; texto: string[]; f: number; aparece?: number; tam?: number; rot?: number}> = ({x, y, R, texto, f, aparece = 6, tam = 54, rot = -8}) => {
  const k = interpolate(f, [aparece, aparece + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.5))});
  const late = 1 + Math.sin(f / 7) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * late})`}>
      <polygon points={estrella(14, R, R * 0.74)} fill={E.dorado} {...INK} strokeWidth={6} />
      <polygon points={estrella(14, R * 0.82, R * 0.6)} fill={E.doradoClaro} />
      {texto.map((t, i) => (
        <text key={i} x={0} y={(i - (texto.length - 1) / 2) * tam * 1.05 + tam * 0.36} textAnchor="middle" fontFamily={bangers} fontWeight={400} letterSpacing={2} fontSize={tam * 1.1} fill={E.morado}>
          {t}
        </text>
      ))}
    </g>
  );
};

const Gaviota: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => {
  const a = Math.sin(f / 4) * 8;
  return <path d={`M${x - 18},${y + a} Q${x - 8},${y - 8} ${x},${y} Q${x + 8},${y - 8} ${x + 18},${y + a}`} fill="none" stroke={E.tinta} strokeWidth={3.5} strokeLinecap="round" />;
};

const Olas: React.FC<{f: number; y: number; ancho: number; color: string; fase?: number; amp?: number}> = ({f, y, ancho, color, fase = 0, amp = 10}) => {
  const off = ((f * 2 + fase) % 120) - 120;
  let d = `M${off},${y}`;
  for (let x = off; x < ancho + 120; x += 60) d += ` q15,${-amp} 30,0 q15,${amp} 30,0`;
  d += ` L${ancho + 120},700 L${off},700 Z`;
  return <path d={d} fill={color} />;
};

const Palmera: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => {
  const r = Math.sin(f / 20) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,0 Q-14,-110 10,-220" fill="none" stroke="#8A6239" strokeWidth={18} strokeLinecap="round" />
      <g transform={`translate(10 -220) rotate(${r})`}>
        {[-160, -120, -60, -20, 20].map((a) => (
          <path key={a} d="M0,0 Q50,-30 100,10 Q50,-8 0,0 Z" fill="#3E9A5B" stroke={E.tinta} strokeWidth={3} transform={`rotate(${a})`} />
        ))}
        <circle cx={0} cy={4} r={9} fill="#7A5230" />
      </g>
    </g>
  );
};

const Edificio: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => {
  const filas = Math.floor((h - 30) / 46);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#fff" {...INK} />
      {Array.from({length: filas}).map((_, r) => (
        <g key={r}>
          <rect x={x + 10} y={y + 20 + r * 46} width={w - 20} height={28} rx={4} fill={E.moradoClaro} stroke={E.tinta} strokeWidth={2.5} />
          <line x1={x + 6} x2={x + w - 6} y1={y + 52 + r * 46} y2={y + 52 + r * 46} stroke={E.dorado} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Fondo exterior: cielo, sol, edificios turísticos, mar con olas, arena, palmera y gaviotas. */
const Playa: React.FC<{f: number; edificios?: boolean}> = ({f, edificios = true}) => (
  <g>
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={E.cielo} />
        <stop offset="1" stopColor={E.moradoClaro} />
      </linearGradient>
    </defs>
    <rect width={940} height={700} fill="url(#cielo)" />
    <g transform={`translate(800 110) rotate(${f * 0.6})`}>
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={-4} y={-96} width={8} height={22} rx={4} fill={E.dorado} transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle cx={800} cy={110} r={58} fill={E.dorado} {...INK} />
    <Gaviota x={((f * 2.2) % 1100) - 80} y={150} f={f} />
    <Gaviota x={((f * 2.2 + 70) % 1100) - 80} y={190} f={f + 5} />
    {edificios && (
      <>
        <Edificio x={40} y={140} w={130} h={300} />
        <Edificio x={185} y={90} w={150} h={350} />
        <Edificio x={350} y={190} w={110} h={250} />
      </>
    )}
    <rect y={420} width={940} height={130} fill={E.mar} />
    <Olas f={f} y={440} ancho={940} color={E.marOscuro} amp={8} />
    <Olas f={f} y={480} ancho={940} color={E.mar} fase={40} amp={10} />
    <path d="M0,540 Q470,515 940,540 L940,700 L0,700 Z" fill={E.arena} />
    <Olas f={f * 0.7} y={536} ancho={940} color="#ffffff" fase={20} amp={6} />
    <path d="M0,548 Q470,523 940,548 L940,700 L0,700 Z" fill={E.arena} />
    <Palmera x={880} y={600} f={f} s={1.1} />
  </g>
);

/** Fondo interior: sala con ventana grande que mira al mar. */
const Sala: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect width={940} height={700} fill={E.moradoClaro} />
    <g>
      <clipPath id="ventana">
        <rect x={500} y={70} width={380} height={300} rx={10} />
      </clipPath>
      <g clipPath="url(#ventana)">
        <rect x={500} y={70} width={380} height={300} fill={E.cielo} />
        <circle cx={800} cy={140} r={36} fill={E.dorado} />
        <g transform="translate(500 0)">
          <rect y={240} width={380} height={130} fill={E.mar} />
          <Olas f={f} y={260} ancho={380} color={E.marOscuro} amp={7} />
          <Olas f={f} y={300} ancho={380} color={E.mar} fase={30} amp={8} />
        </g>
        <Gaviota x={500 + ((f * 2) % 420)} y={130} f={f} />
      </g>
      <rect x={500} y={70} width={380} height={300} rx={10} fill="none" {...INK} strokeWidth={6} />
      <line x1={690} x2={690} y1={70} y2={370} stroke={E.tinta} strokeWidth={6} />
    </g>
    <rect y={560} width={940} height={140} fill="#D9B98C" />
    {Array.from({length: 8}).map((_, i) => (
      <line key={i} x1={i * 130} x2={i * 130 - 40} y1={560} y2={700} stroke="#B8925F" strokeWidth={3} />
    ))}
    <line x1={0} x2={940} y1={560} y2={560} {...INK} />
  </g>
);

/* ================= escenas ================= */
type EscenaProps = {f: number};

const Portada: React.FC<EscenaProps> = ({f}) => (
  <>
    <Playa f={f} />
    <Dueno f={f} x={560} y={650} s={1.15} mano="llaves" salta={f > 20 && f < 70} />
    <Explosion x={250} y={500} R={170} texto={['¡5', 'claves!']} f={f} aparece={10} tam={70} />
  </>
);

const Emocion: React.FC<EscenaProps> = ({f}) => {
  const entra = interpolate(f, [20, 50], [1100, 700], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <>
      <Playa f={f} />
      <Dueno f={f} x={260} y={650} s={1.1} salta={f < 70} brazosArriba={f < 70} habla={f >= 8 && f < 60} />
      <Claudia f={f} x={entra} y={650} s={1.1} saluda={f > 50 && f < 110} habla={f > 70} espejo />
      <Kira f={f} guion="corre" y={655} />
      <Globo x={40} y={30} w={420} lineas={['¡Lo quiero subir', 'ya mismo!']} cola="izq" aparece={8} f={f} />
      <Globo x={500} y={70} w={400} lineas={['¡Espérate', 'tantico!']} cola="der" aparece={60} f={f} />
    </>
  );
};

const Clave1: React.FC<EscenaProps> = ({f}) => {
  const tacha = interpolate(f, [40, 56], [0, 1], clamp);
  return (
    <>
      <Sala f={f} />
      {/* cama sin tender */}
      <g transform="translate(70 430)">
        <rect x={0} y={60} width={330} height={80} rx={10} fill="#fff" {...INK} />
        <rect x={0} y={20} width={30} height={150} rx={6} fill="#8A6239" {...INK} />
        <path d="M30,60 Q120,10 190,70 Q260,30 330,62 L330,100 L30,100 Z" fill="#B8D8E8" {...INK} />
        <rect x={40} y={36} width={80} height={34} rx={14} fill="#fff" {...INK} transform="rotate(-14 80 50)" />
        <path d={`M-10,-10 L${-10 + 350 * tacha},${-10 + 200 * tacha}`} stroke="#D64545" strokeWidth={18} strokeLinecap="round" />
        <path d={`M340,-10 L${340 - 350 * tacha},${-10 + 200 * tacha}`} stroke="#D64545" strokeWidth={18} strokeLinecap="round" />
      </g>
      {/* cronómetro */}
      <g transform={`translate(260 210) scale(${1 + Math.sin(f / 5) * 0.03})`}>
        <rect x={-18} y={-128} width={36} height={26} rx={6} fill={E.dorado} {...INK} />
        <circle r={110} fill="#fff" {...INK} strokeWidth={6} />
        <circle r={94} fill="none" stroke={E.dorado} strokeWidth={10} />
        {Array.from({length: 12}).map((_, i) => (
          <line key={i} x1={0} x2={0} y1={-80} y2={-66} stroke={E.tinta} strokeWidth={5} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={0} x2={0} y2={-74} stroke="#D64545" strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 7})`} />
        <circle r={10} fill={E.tinta} />
      </g>
      <Claudia f={f} x={760} y={660} s={1.05} señala espejo habla />
      <Kira f={f} guion="osito" y={672} />
    </>
  );
};

const Clave2: React.FC<EscenaProps> = ({f}) => {
  const cae = spring({frame: f - 10, fps: FPS, config: {damping: 8, stiffness: 90}});
  const doradas = [5, 6, 12, 13, 19, 20, 24, 25, 26];
  return (
    <>
      <Sala f={f} />
      {/* calendario */}
      <g transform="translate(60 80)">
        <rect width={400} height={420} rx={16} fill="#fff" {...INK} strokeWidth={5} />
        <rect width={400} height={70} rx={16} fill={E.morado} {...INK} strokeWidth={5} />
        <text x={200} y={48} textAnchor="middle" fontFamily={pacifico} fontWeight={400} fontSize={34} fill="#fff">
          Temporada alta
        </text>
        {Array.from({length: 28}).map((_, i) => {
          const c = i % 7;
          const r = Math.floor(i / 7);
          const oro = doradas.includes(i);
          const brillo = oro ? interpolate(f, [30 + doradas.indexOf(i) * 4, 38 + doradas.indexOf(i) * 4], [0, 1], clamp) : 0;
          return (
            <g key={i} transform={`translate(${22 + c * 52} ${96 + r * 76})`}>
              <rect width={44} height={62} rx={8} fill={oro ? E.dorado : E.moradoClaro} opacity={oro ? 0.25 + brillo * 0.75 : 1} stroke={E.tinta} strokeWidth={2} />
              <text x={22} y={42} textAnchor="middle" fontFamily={baloo} fontWeight={700} fontSize={26} fill={E.morado}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </g>
      {/* etiqueta 20% */}
      <g transform={`translate(640 ${-160 + cae * 380}) rotate(${-12 + Math.sin(f / 9) * 4})`}>
        <line x1={0} y1={-150} x2={0} y2={-95} stroke={E.tinta} strokeWidth={4} />
        <path d="M-95,-95 L95,-95 L95,90 L0,140 L-95,90 Z" fill={E.dorado} {...INK} strokeWidth={6} />
        <circle cx={0} cy={-70} r={12} fill={E.moradoClaro} {...INK} />
        <text x={0} y={30} textAnchor="middle" fontFamily={bangers} fontWeight={400} fontSize={96} fill={E.morado}>
          20%
        </text>
        <text x={0} y={80} textAnchor="middle" fontFamily={baloo} fontWeight={700} fontSize={28} fill={E.morado}>
          3 primeras
        </text>
      </g>
      <Claudia f={f} x={790} y={665} s={0.95} señala espejo habla />
      <Kira f={f} guion="bebe" y={672} />
    </>
  );
};

const Clave3: React.FC<EscenaProps> = ({f}) => {
  const t = f % 45;
  const flash = interpolate(t, [0, 2, 10], [0, 0.85, 0], clamp);
  return (
    <>
      <Sala f={f} />
      {/* cama bien tendida */}
      <g transform="translate(470 470)">
        <rect x={0} y={40} width={300} height={70} rx={10} fill="#fff" {...INK} />
        <rect x={270} y={0} width={30} height={130} rx={6} fill="#8A6239" {...INK} />
        <rect x={0} y={56} width={270} height={40} fill={E.morado} />
        <rect x={0} y={84} width={270} height={10} fill={E.dorado} />
        <rect x={200} y={14} width={64} height={34} rx={14} fill="#fff" {...INK} />
      </g>
      <Fotografo f={f} x={230} y={660} s={1.05} />
      <Claudia f={f} x={430} y={665} s={0.95} señala={true} habla />
      <Kira f={f} guion="camita" y={672} />
      <g transform="translate(330 300)" opacity={flash > 0.05 ? 1 : 0}>
        <polygon points={estrella(8, 70, 26)} fill="#FFF6C8" />
      </g>
      <rect width={940} height={700} fill="#fff" opacity={flash * 0.6} />
    </>
  );
};

const Clave4: React.FC<EscenaProps> = ({f}) => {
  const mx = 460 + Math.sin(f / 22) * 160;
  const my = 330 + Math.sin(f / 15) * 90;
  const casas = [
    [170, 260],
    [330, 210],
    [520, 300],
    [690, 240],
    [260, 430],
    [460, 470],
    [650, 430],
  ];
  return (
    <>
      <rect width={940} height={700} fill={E.moradoClaro} />
      {/* mapa */}
      <g transform="translate(40 40)">
        <rect width={860} height={620} rx={20} fill="#F7F1E3" {...INK} strokeWidth={6} />
        <path d="M0,20 Q0,0 20,0 L840,0 Q860,0 860,20 L860,130 Q640,170 430,120 Q200,70 0,130 Z" fill={E.mar} {...INK} />
        <path d={`M${30 + (f % 60)},60 q15,-8 30,0 q15,8 30,0 M${330 + (f % 60)},80 q15,-8 30,0 q15,8 30,0 M${600 + (f % 60)},55 q15,-8 30,0 q15,8 30,0`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        <path d="M60,620 L240,140 M520,620 L600,130 M0,330 Q430,290 860,350" stroke="#fff" strokeWidth={22} fill="none" />
        <path d="M60,620 L240,140 M520,620 L600,130 M0,330 Q430,290 860,350" stroke="#E2D5B8" strokeWidth={4} fill="none" strokeDasharray="14 12" />
      </g>
      {casas.map(([x, y], i) => {
        const cerca = Math.hypot(mx - x, my - y) < 120;
        const k = interpolate(f, [8 + i * 4, 18 + i * 4], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k * (cerca ? 1.25 : 1)})`}>
            <path d="M-34,0 L0,-34 L34,0 Z" fill={cerca ? E.dorado : E.morado} {...INK} />
            <rect x={-26} y={0} width={52} height={40} fill="#fff" {...INK} />
            <rect x={-8} y={14} width={16} height={26} fill={cerca ? E.dorado : E.moradoClaro} stroke={E.tinta} strokeWidth={2.5} />
          </g>
        );
      })}
      {/* lupa */}
      <g transform={`translate(${mx} ${my})`}>
        <line x1={70} y1={70} x2={150} y2={150} stroke={E.tinta} strokeWidth={30} strokeLinecap="round" />
        <line x1={70} y1={70} x2={150} y2={150} stroke={E.dorado} strokeWidth={18} strokeLinecap="round" />
        <circle r={100} fill="#fff" opacity={0.25} />
        <circle r={100} fill="none" stroke={E.tinta} strokeWidth={22} />
        <circle r={100} fill="none" stroke={E.dorado} strokeWidth={12} />
        <path d="M-60,-40 Q-50,-70 -20,-78" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      </g>
    </>
  );
};

const Clave5: React.FC<EscenaProps> = ({f}) => {
  const sube = spring({frame: f - 6, fps: FPS, config: {damping: 10}});
  const estrellas = [
    [180, 170],
    [300, 90],
    [470, 60],
    [640, 90],
    [760, 170],
  ];
  return (
    <>
      <Playa f={f} edificios={false} />
      <g transform={`translate(470 ${700 - sube * 250}) scale(${1 + Math.sin(f / 8) * 0.03})`}>
        <rect x={-90} y={60} width={180} height={50} rx={6} fill={E.morado} {...INK} />
        <rect x={-30} y={10} width={60} height={50} fill={E.dorado} {...INK} />
        <path d="M-150,-170 Q-200,-100 -100,-60 M150,-170 Q200,-100 100,-60" fill="none" stroke={E.dorado} strokeWidth={22} />
        <path d="M-150,-170 Q-200,-100 -100,-60 M150,-170 Q200,-100 100,-60" fill="none" stroke={E.tinta} strokeWidth={4} />
        <path d="M-120,-200 L120,-200 Q120,-20 0,10 Q-120,-20 -120,-200 Z" fill={E.dorado} {...INK} strokeWidth={6} />
        <path d="M-80,-180 Q-80,-80 -30,-40" fill="none" stroke="#FFF1C4" strokeWidth={14} strokeLinecap="round" />
        <polygon points={estrella(5, 40, 17)} fill="#fff" transform="translate(0 -110)" {...INK} strokeWidth={3} />
      </g>
      {estrellas.map(([x, y], i) => {
        const k = interpolate(f, [24 + i * 7, 32 + i * 7], [0, 1], {...clamp, easing: Easing.out(Easing.back(3))});
        return <polygon key={i} points={estrella(5, 38, 16)} fill={E.dorado} {...INK} transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin((f + i * 9) / 10) * 10})`} />;
      })}
      <Claudia f={f} x={150} y={660} s={0.9} brazosArriba={f > 40} />
      <Kira f={f} guion="salta" y={665} />
      <Dueno f={f} x={790} y={660} s={0.9} brazosArriba={f > 40} salta={f > 40} espejo />
    </>
  );
};

const Cierre: React.FC<EscenaProps> = ({f}) => {
  const junta = interpolate(f, [10, 34], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const choca = f > 34;
  return (
    <>
      <Playa f={f} />
      {/* baranda de balcón */}
      <rect x={0} y={560} width={940} height={14} fill="#fff" {...INK} />
      {Array.from({length: 16}).map((_, i) => (
        <rect key={i} x={20 + i * 60} y={574} width={10} height={126} fill="#fff" stroke={E.tinta} strokeWidth={2.5} />
      ))}
      <Claudia f={f} x={320 + junta * 60} y={660} s={1.1} saluda={choca} habla />
      <Kira f={f} guion="cruza-y-se-sienta" y={672} />
      <Dueno f={f} x={640 - junta * 60} y={660} s={1.1} saluda={choca} espejo />
      {choca && <Explosion x={470} y={200} R={80} texto={['¡Listo!']} f={f - 34} aparece={0} tam={34} rot={6} />}
    </>
  );
};

const Firma: React.FC<EscenaProps> = ({f}) => (
  <>
    <rect width={940} height={700} fill={E.morado} />
    <Olas f={f} y={600} ancho={940} color={E.moradoOscuro} amp={10} />
    <Claudia f={f} x={470} y={575} s={1.3} saluda />
    <Kira f={f} guion="descansa" y={585} s={1.25} />
  </>
);

/* ================= La travesía de Marlon y Daniela: personajes y escenas ================= */
const PELO_CAFE = '#6B4226';
const PELO_CAFE_LINEA = '#43280F';

/** Persona genérica de la serie: Marlon, Daniela, el mecánico y el personal de la residencia. */
type Persona = {
  f: number; x: number; y: number; s?: number; espejo?: boolean; desfase?: number;
  piel: string; pelo: 'corto' | 'largo'; colorPelo?: string; camisa: string; estampado?: boolean;
  abajo: 'short' | 'pantalon' | 'vestido' | 'overol'; colorAbajo: string; gorra?: string;
  brazoD?: number; brazoI?: number; celular?: boolean; objeto?: 'maleta' | 'nevera' | 'llave' | 'coca';
  cara?: 'feliz' | 'preocupada' | 'sorpresa'; habla?: boolean; salta?: boolean; lentes?: boolean;
};
const PersonaComic: React.FC<Persona> = (p) => {
  const {f, x, y, s = 1, espejo, desfase = 0, piel, pelo, colorPelo = PELO_CAFE, camisa, estampado, abajo, colorAbajo, gorra, celular, objeto, cara = 'feliz', habla, salta, lentes} = p;
  const dy = salta ? -Math.abs(Math.sin((f + desfase) / 6)) * 24 : Math.sin((f + desfase) / 14) * 3;
  const brazoD = p.brazoD ?? (celular ? -150 : objeto ? 8 : 10);
  const brazoI = p.brazoI ?? -10;
  const boca = habla ? 3 + Math.abs(Math.sin((f + desfase) / 2.6)) * 8 : 0;
  const largo = pelo === 'largo';
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${espejo ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={50} ry={9} fill="#000" opacity={0.12} />
      {largo && <path d="M-58,-250 Q-70,-170 -52,-140 L52,-140 Q70,-170 58,-250 Z" fill={colorPelo} stroke={PELO_CAFE_LINEA} strokeWidth={3.5} strokeLinejoin="round" />}
      {/* piernas */}
      {abajo === 'vestido' ? (
        <>
          <rect x={-24} y={-60} width={16} height={58} rx={7} fill={piel} {...INK} strokeWidth={3} />
          <rect x={8} y={-60} width={16} height={58} rx={7} fill={piel} {...INK} strokeWidth={3} />
        </>
      ) : (
        <>
          <rect x={-30} y={-84} width={22} height={82} rx={8} fill={abajo === 'short' ? piel : colorAbajo} {...INK} />
          <rect x={8} y={-84} width={22} height={82} rx={8} fill={abajo === 'short' ? piel : colorAbajo} {...INK} />
          {abajo === 'short' && <path d="M-34,-92 L-34,-44 L-4,-44 L0,-64 L4,-44 L34,-44 L34,-92 Z" fill={colorAbajo} {...INK} />}
        </>
      )}
      <ellipse cx={-19} cy={-2} rx={16} ry={7} fill={abajo === 'overol' ? '#3A3A40' : '#fff'} {...INK} strokeWidth={3} />
      <ellipse cx={19} cy={-2} rx={16} ry={7} fill={abajo === 'overol' ? '#3A3A40' : '#fff'} {...INK} strokeWidth={3} />
      {/* brazo izquierdo */}
      <g transform={`rotate(${brazoI} -40 -168)`}>
        <rect x={-54} y={-170} width={22} height={80} rx={10} fill={piel} {...INK} />
        <rect x={-55} y={-172} width={24} height={30} rx={10} fill={abajo === 'overol' ? colorAbajo : camisa} {...INK} strokeWidth={3} />
      </g>
      {/* torso */}
      {abajo === 'vestido' ? (
        <path d="M-40,-176 Q0,-186 40,-176 L46,-60 Q0,-48 -46,-60 Z" fill={colorAbajo} {...INK} />
      ) : abajo === 'overol' ? (
        <>
          <path d="M-46,-176 Q0,-186 46,-176 L48,-84 L-48,-84 Z" fill={camisa} {...INK} />
          <path d="M-36,-150 L36,-150 L40,-84 L-40,-84 Z" fill={colorAbajo} {...INK} />
          <path d="M-30,-176 L-30,-150 M30,-176 L30,-150" stroke={colorAbajo} strokeWidth={9} />
          <rect x={-14} y={-140} width={28} height={20} rx={4} fill="none" stroke={E.tinta} strokeWidth={2.5} />
          <circle cx={24} cy={-112} r={7} fill="#6E6A60" opacity={0.5} />
        </>
      ) : (
        <path d="M-46,-176 Q0,-186 46,-176 L48,-80 L-48,-80 Z" fill={camisa} {...INK} />
      )}
      {estampado && [[-24, -150], [16, -160], [-6, -120], [26, -110], [-30, -100]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-5} rx={3.2} ry={5} fill="#FFF3C4" transform={`rotate(${a})`} />)}
          <circle r={2.5} fill={E.dorado} />
        </g>
      ))}
      {abajo !== 'overol' && abajo !== 'vestido' && <path d="M-14,-178 L0,-158 L14,-178" fill="none" stroke={E.tinta} strokeWidth={3} strokeLinejoin="round" />}
      {/* brazo derecho */}
      <g transform={`rotate(${brazoD} 40 -168)`}>
        <rect x={32} y={-170} width={22} height={80} rx={10} fill={piel} {...INK} />
        <rect x={31} y={-172} width={24} height={30} rx={10} fill={abajo === 'overol' ? colorAbajo : camisa} {...INK} strokeWidth={3} />
        {celular && <rect x={30} y={-116} width={22} height={40} rx={5} fill="#2B2B33" stroke={E.tinta} strokeWidth={2.5} />}
        {objeto === 'llave' && (
          <g transform="translate(43 -84) rotate(20)">
            <rect x={-5} y={0} width={10} height={50} rx={4} fill="#9AA3AD" stroke={E.tinta} strokeWidth={2.5} />
            <path d="M-14,52 a14,14 0 1 0 28,0 l-7,-2 l0,8 l-14,0 l0,-8 Z" fill="#9AA3AD" stroke={E.tinta} strokeWidth={2.5} />
          </g>
        )}
      </g>
      {objeto === 'maleta' && (
        <g transform="translate(58 -20)">
          <rect x={-6} y={-96} width={12} height={20} rx={4} fill="none" stroke={E.tinta} strokeWidth={4} />
          <rect x={-34} y={-80} width={68} height={86} rx={10} fill={E.morado} {...INK} />
          <path d="M-34,-50 L34,-50" stroke={E.dorado} strokeWidth={5} />
          <circle cx={-22} cy={8} r={6} fill={E.tinta} />
          <circle cx={22} cy={8} r={6} fill={E.tinta} />
        </g>
      )}
      {objeto === 'nevera' && (
        <g transform="translate(0 -96)">
          <rect x={-52} y={-28} width={104} height={64} rx={10} fill="#3FA7C9" {...INK} />
          <rect x={-56} y={-38} width={112} height={18} rx={6} fill="#fff" {...INK} />
          <path d="M-30,-38 Q0,-62 30,-38" fill="none" stroke={E.tinta} strokeWidth={5} />
        </g>
      )}
      {objeto === 'coca' && (
        <g transform="translate(0 -104)">
          <rect x={-40} y={-20} width={80} height={42} rx={8} fill="#E8F4F8" {...INK} />
          <rect x={-44} y={-28} width={88} height={14} rx={5} fill={E.dorado} {...INK} strokeWidth={3} />
          <ellipse cx={-14} cy={2} rx={10} ry={7} fill="#F2B23A" />
          <ellipse cx={12} cy={4} rx={9} ry={6} fill="#E85D4A" />
        </g>
      )}
      {(objeto === 'nevera' || objeto === 'coca') && (
        <>
          <circle cx={-52} cy={-100} r={10} fill={piel} {...INK} strokeWidth={3} />
          <circle cx={52} cy={-100} r={10} fill={piel} {...INK} strokeWidth={3} />
        </>
      )}
      {/* cabeza */}
      <rect x={-12} y={-192} width={24} height={20} fill={piel} {...INK} />
      <circle cx={0} cy={-244} r={58} fill={piel} {...INK} />
      {largo ? (
        <path d="M-60,-238 Q-66,-306 0,-304 Q66,-306 60,-238 Q50,-276 4,-282 Q-30,-270 -60,-238 Z" fill={colorPelo} stroke={PELO_CAFE_LINEA} strokeWidth={3.5} strokeLinejoin="round" />
      ) : (
        <path d="M-58,-250 Q-60,-308 0,-306 Q60,-308 58,-250 Q46,-282 10,-284 Q-24,-290 -40,-270 Q-50,-262 -58,-250 Z" fill={colorPelo} stroke={PELO_CAFE_LINEA} strokeWidth={3.5} strokeLinejoin="round" />
      )}
      {gorra && (
        <g>
          <path d="M-60,-262 Q-58,-312 0,-310 Q58,-312 60,-262 Z" fill={gorra} {...INK} />
          <rect x={28} y={-272} width={56} height={14} rx={7} fill={gorra} {...INK} />
        </g>
      )}
      {lentes && (
        <g>
          <rect x={-46} y={-300} width={36} height={20} rx={8} fill="#2B2B33" stroke={E.dorado} strokeWidth={3} />
          <rect x={10} y={-300} width={36} height={20} rx={8} fill="#2B2B33" stroke={E.dorado} strokeWidth={3} />
        </g>
      )}
      {/* cara */}
      {cara === 'sorpresa' ? (
        [-22, 22].map((ex) => <circle key={ex} cx={ex} cy={-240} r={8} fill="#fff" stroke={E.tinta} strokeWidth={3} />)
      ) : null}
      <ellipse cx={-22} cy={-240} rx={cara === 'sorpresa' ? 3.5 : 6.5} ry={cara === 'sorpresa' ? 3.5 : parpadea(f, desfase)} fill={E.tinta} />
      <ellipse cx={22} cy={-240} rx={cara === 'sorpresa' ? 3.5 : 6.5} ry={cara === 'sorpresa' ? 3.5 : parpadea(f, desfase)} fill={E.tinta} />
      {cara === 'preocupada' ? (
        <path d="M-34,-254 L-12,-262 M12,-262 L34,-254" fill="none" stroke={PELO_CAFE_LINEA} strokeWidth={5} strokeLinecap="round" transform="scale(1 1)" />
      ) : (
        <path d="M-34,-260 Q-22,-268 -10,-262 M10,-262 Q22,-268 34,-260" fill="none" stroke={PELO_CAFE_LINEA} strokeWidth={5} strokeLinecap="round" />
      )}
      <circle cx={-36} cy={-218} r={8} fill="#F4A3A8" opacity={0.6} />
      <circle cx={36} cy={-218} r={8} fill="#F4A3A8" opacity={0.6} />
      {cara === 'sorpresa' ? (
        <ellipse cx={0} cy={-208} rx={9} ry={12} fill="#7A2633" stroke={E.tinta} strokeWidth={3} />
      ) : habla ? (
        <ellipse cx={0} cy={-210} rx={11} ry={boca} fill="#7A2633" stroke={E.tinta} strokeWidth={3} />
      ) : cara === 'preocupada' ? (
        <path d="M-14,-204 Q0,-216 14,-204" fill="none" stroke={E.tinta} strokeWidth={4} strokeLinecap="round" />
      ) : (
        <path d="M-16,-214 Q0,-198 16,-214" fill="none" stroke={E.tinta} strokeWidth={4} strokeLinecap="round" />
      )}
    </g>
  );
};

type PoseViajero = Omit<Persona, 'piel' | 'pelo' | 'camisa' | 'abajo' | 'colorAbajo'>;
/** Marlon: cabello café corto, camisa playera con flores y bermuda. */
const Marlon: React.FC<PoseViajero> = (p) => <PersonaComic piel="#D9A27A" pelo="corto" camisa="#2BA39A" estampado abajo="short" colorAbajo="#D8C49A" desfase={5} {...p} />;
/** Daniela: cabello café largo, vestido coral y gafas de sol en la cabeza. */
const Daniela: React.FC<PoseViajero> = (p) => <PersonaComic piel={E.piel1} pelo="largo" camisa="#F07B6B" abajo="vestido" colorAbajo="#F07B6B" lentes desfase={11} {...p} />;
const Mecanico: React.FC<PoseViajero> = (p) => <PersonaComic piel="#B87A52" pelo="corto" colorPelo="#2A1A10" camisa="#E7E2D6" abajo="overol" colorAbajo="#3C6E9E" gorra="#C0392B" desfase={3} {...p} />;
const Empleada: React.FC<PoseViajero> = (p) => <PersonaComic piel="#C98B62" pelo="largo" colorPelo="#2A1A10" camisa="#4F9A6B" abajo="pantalon" colorAbajo="#3B3B46" desfase={8} {...p} />;

/** El carro rojo, de perfil y mirando a la derecha. Origen: centro abajo, en el piso. */
const Carro: React.FC<{f: number; x: number; y: number; s?: number; giro?: number; humo?: number; capo?: boolean; caras?: 'feliz' | 'sorpresa' | false; tiembla?: boolean}> = ({f, x, y, s = 1, giro = 0, humo = 0, capo, caras = false, tiembla}) => {
  const sx = tiembla ? Math.sin(f * 2.3) * 4 : 0;
  const ROJO = '#D63A3A';
  const ROJO_OSC = '#A82626';
  const cuerpo = 'M-190,-40 L-192,-92 Q-188,-112 -160,-114 L-112,-116 L-74,-170 Q-64,-182 -42,-182 L64,-182 Q88,-182 100,-170 L140,-120 L176,-112 Q198,-106 196,-80 L194,-40 Z';
  const vent1 = 'M-62,-168 L-10,-168 L-10,-122 L-94,-122 Z';
  const vent2 = 'M2,-168 L62,-168 Q76,-168 86,-156 L112,-122 L2,-122 Z';
  const id = `carro${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x + sx} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={200} ry={12} fill="#000" opacity={0.15} />
      {/* maletas en la parrilla */}
      <rect x={-70} y={-200} width={150} height={8} rx={4} fill="#3A3A40" />
      <rect x={-62} y={-232} width={62} height={34} rx={6} fill={E.morado} {...INK} strokeWidth={3} />
      <rect x={6} y={-226} width={54} height={28} rx={6} fill={E.dorado} {...INK} strokeWidth={3} />
      <path d={cuerpo} fill={ROJO} {...INK} />
      <path d="M-188,-70 L194,-70" stroke={ROJO_OSC} strokeWidth={6} />
      <defs>
        <clipPath id={`${id}a`}><path d={vent1} /></clipPath>
        <clipPath id={`${id}b`}><path d={vent2} /></clipPath>
      </defs>
      <path d={vent1} fill="#CDEBF7" stroke={E.tinta} strokeWidth={3} />
      <path d={vent2} fill="#CDEBF7" stroke={E.tinta} strokeWidth={3} />
      {caras && (
        <>
          <g clipPath={`url(#${id}a)`}>
            <circle cx={-46} cy={-128} r={24} fill={E.piel1} stroke={E.tinta} strokeWidth={2.5} />
            <path d="M-72,-130 Q-74,-160 -46,-158 Q-20,-160 -20,-132 Q-30,-148 -46,-148 Q-62,-148 -72,-130 Z" fill={PELO_CAFE} />
            <circle cx={-38} cy={-128} r={caras === 'sorpresa' ? 4 : 2.8} fill={caras === 'sorpresa' ? '#fff' : E.tinta} stroke={E.tinta} strokeWidth={1.5} />
            {caras === 'sorpresa' && <ellipse cx={-36} cy={-114} rx={4} ry={5} fill="#7A2633" />}
          </g>
          <g clipPath={`url(#${id}b)`}>
            <circle cx={44} cy={-128} r={24} fill="#D9A27A" stroke={E.tinta} strokeWidth={2.5} />
            <path d="M20,-134 Q20,-160 44,-158 Q68,-160 68,-134 Q58,-148 44,-148 Q30,-148 20,-134 Z" fill={PELO_CAFE} />
            <circle cx={54} cy={-128} r={caras === 'sorpresa' ? 4 : 2.8} fill={caras === 'sorpresa' ? '#fff' : E.tinta} stroke={E.tinta} strokeWidth={1.5} />
            {caras === 'sorpresa' && <ellipse cx={56} cy={-114} rx={4} ry={5} fill="#7A2633" />}
            {/* timón */}
            <path d="M82,-140 L70,-118" stroke={E.tinta} strokeWidth={5} strokeLinecap="round" />
          </g>
        </>
      )}
      <path d="M-4,-168 L-4,-60" stroke={E.tinta} strokeWidth={3} />
      <rect x={-34} y={-104} width={18} height={6} rx={3} fill={E.tinta} />
      <rect x={50} y={-104} width={18} height={6} rx={3} fill={E.tinta} />
      <path d="M178,-100 L194,-96 L192,-80 L178,-82 Z" fill="#FFF3B0" stroke={E.tinta} strokeWidth={2.5} />
      <rect x={-196} y={-92} width={12} height={18} rx={3} fill="#F2A33A" stroke={E.tinta} strokeWidth={2.5} />
      {capo && (
        <>
          <rect x={112} y={-122} width={70} height={16} rx={4} fill="#5E6670" stroke={E.tinta} strokeWidth={2.5} />
          <path d="M140,-120 L176,-112 L190,-110 L188,-118 Z" fill={ROJO} stroke={E.tinta} strokeWidth={3} transform="rotate(-62 140 -120)" />
        </>
      )}
      {[-112, 118].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-34} r={40} fill="#2B2B33" stroke={E.tinta} strokeWidth={4} />
          <g transform={`rotate(${giro} ${wx} -34)`}>
            <circle cx={wx} cy={-34} r={20} fill="#C8CDD3" stroke={E.tinta} strokeWidth={3} />
            {[0, 72, 144, 216, 288].map((a) => <line key={a} x1={wx} y1={-34} x2={wx} y2={-50} stroke={E.tinta} strokeWidth={3} transform={`rotate(${a} ${wx} -34)`} />)}
          </g>
        </g>
      ))}
      {humo > 0 && Array.from({length: 6}).map((_, i) => {
        const t = ((f * 1.4 + i * 18) % 110) / 110;
        return <circle key={i} cx={150 + Math.sin(t * 7 + i) * 18 + t * 40} cy={-130 - t * 170} r={16 + t * 34} fill="#8D8D96" opacity={(1 - t) * 0.75 * humo} stroke={E.tinta} strokeWidth={2} strokeOpacity={(1 - t) * 0.5 * humo} />;
      })}
    </g>
  );
};

const Letrero: React.FC<{x: number; y: number; texto: string; color?: string; tam?: number; ancho?: number}> = ({x, y, texto, color = '#2E8B57', tam = 40, ancho = 210}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-7} y={-170} width={14} height={170} fill="#8A8F96" stroke={E.tinta} strokeWidth={3} />
    <rect x={-ancho / 2} y={-240} width={ancho} height={80} rx={10} fill={color} stroke="#fff" strokeWidth={5} />
    <rect x={-ancho / 2} y={-240} width={ancho} height={80} rx={10} fill="none" stroke={E.tinta} strokeWidth={3} />
    <text x={0} y={-200 + tam * 0.36} textAnchor="middle" fontFamily={outfit} fontWeight={700} fontSize={tam} fill="#fff">
      {texto}
    </text>
  </g>
);

const Montanas: React.FC<{off?: number; color?: string; y?: number}> = ({off = 0, color = '#7FB77E', y = 430}) => {
  const o = ((off % 600) + 600) % 600;
  let d = `M${-o - 600},${y}`;
  for (let i = 0; i < 6; i++) d += ` q150,-170 300,0 q150,-110 300,0`;
  return <path d={`${d} L${2400 - o},700 L${-o - 600},700 Z`} fill={color} stroke={E.tinta} strokeWidth={3} />;
};

const Salida: React.FC<EscenaProps> = ({f}) => {
  const camina = interpolate(f, [0, 70], [0, 1], suave);
  return (
    <>
      <rect width={940} height={700} fill={E.cielo} />
      <circle cx={140} cy={130} r={46} fill={E.dorado} {...INK} />
      <Montanas color="#9CCB8F" y={360} />
      <Montanas color="#6FAE6A" y={440} off={250} />
      {/* casitas de Ocaña */}
      {[[60, 420], [200, 400]].map(([hx, hy], i) => (
        <g key={i}>
          <rect x={hx} y={hy} width={120} height={110} fill="#fff" {...INK} />
          <path d={`M${hx - 14},${hy} L${hx + 60},${hy - 50} L${hx + 134},${hy} Z`} fill="#C8553D" {...INK} />
          <rect x={hx + 46} y={hy + 50} width={30} height={60} fill="#8A6239" {...INK} strokeWidth={3} />
          <rect x={hx + 14} y={hy + 26} width={22} height={22} fill={E.cielo} {...INK} strokeWidth={3} />
          <rect x={hx + 86} y={hy + 26} width={22} height={22} fill={E.cielo} {...INK} strokeWidth={3} />
        </g>
      ))}
      <rect y={520} width={940} height={180} fill="#C9C2B4" />
      <line x1={0} x2={940} y1={520} y2={520} {...INK} />
      <Letrero x={862} y={600} texto="Ocaña" ancho={136} tam={34} />
      <Carro f={f} x={650} y={612} s={0.9} />
      <Marlon f={f} x={90 + camina * 140} y={622} s={0.82} objeto="maleta" />
      <Daniela f={f} x={370} y={626} s={0.82} objeto="coca" habla={f > 60 && f < 110} />
    </>
  );
};

const Varada: React.FC<EscenaProps> = ({f}) => {
  const d = interpolate(f, [0, 50, 72], [0, 600, 700], {...clamp, easing: Easing.out(Easing.quad)});
  const parado = f >= 72;
  const humo = interpolate(f, [72, 90], [0, 1], clamp);
  return (
    <>
      <rect width={940} height={700} fill="#F3E2B8" />
      <rect width={940} height={340} fill={E.cielo} />
      <circle cx={760} cy={110} r={50} fill={E.dorado} {...INK} />
      <Montanas off={d * 0.15} color="#A9B98A" y={370} />
      <rect y={430} width={940} height={270} fill="#E3CF95" />
      {/* arbustos secos del Cesar */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const bx = ((i * 260 - d) % 1560 + 1560) % 1560 - 200;
        return (
          <g key={i} transform={`translate(${bx} 470)`}>
            <path d="M0,0 L0,-60" stroke="#7A5230" strokeWidth={8} />
            <ellipse cx={0} cy={-70} rx={46} ry={24} fill="#8FA65A" stroke={E.tinta} strokeWidth={3} />
          </g>
        );
      })}
      <rect y={520} width={940} height={120} fill="#5D5F66" />
      <line x1={0} x2={940} y1={520} y2={520} {...INK} />
      <line x1={0} x2={940} y1={640} y2={640} {...INK} />
      {Array.from({length: 10}).map((_, i) => {
        const lx = ((i * 120 - d) % 1200 + 1200) % 1200 - 120;
        return <rect key={i} x={lx} y={576} width={64} height={10} rx={4} fill="#F2D35C" />;
      })}
      <Letrero x={1460 - d} y={520} texto="El Copey" ancho={230} />
      <Carro f={f} x={360} y={622} s={0.95} giro={d * 1.6} humo={humo} caras={parado ? 'sorpresa' : 'feliz'} tiembla={f > 72 && f < 92} />
      {!parado && <path d={`M${120 - (f % 10) * 3},560 l-60,0 M${110 - (f % 12) * 3},590 l-80,0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />}
      {parado && <Explosion x={470} y={220} R={110} texto={['¡PUM!']} f={f - 72} aparece={0} tam={58} rot={10} />}
    </>
  );
};

const Taller: React.FC = () => (
  <g>
    <rect width={940} height={700} fill="#DCE1E7" />
    <rect x={600} y={190} width={300} height={140} rx={8} fill="#B7A27E" {...INK} />
    {[[640, 225, 0], [700, 215, 20], [760, 225, -15], [820, 219, 10]].map(([tx, ty, r], i) => (
      <g key={i} transform={`translate(${tx} ${ty}) rotate(${r})`}>
        <rect x={-5} y={0} width={10} height={80} rx={4} fill="#8E969F" stroke={E.tinta} strokeWidth={2.5} />
        <circle cx={0} cy={0} r={13} fill="none" stroke="#8E969F" strokeWidth={8} />
      </g>
    ))}
    <rect x={40} y={40} width={300} height={70} rx={10} fill="#C0392B" {...INK} />
    <text x={190} y={90} textAnchor="middle" fontFamily={bangers} fontWeight={400} fontSize={50} letterSpacing={4} fill="#fff">TALLER</text>
    <rect y={540} width={940} height={160} fill="#A9A49A" />
    <line x1={0} x2={940} y1={540} y2={540} {...INK} />
    <ellipse cx={330} cy={640} rx={70} ry={12} fill="#5A564F" opacity={0.4} />
  </g>
);

const MecanicoEscena: React.FC<EscenaProps> = ({f}) => {
  const encoge = f > 25;
  const hombros = encoge ? Math.sin(f / 6) * 6 : 0;
  return (
    <>
      <Taller />
      <Carro f={f} x={250} y={630} s={0.9} capo humo={0.25} />
      <Mecanico f={f} x={520} y={650} s={0.9} brazoD={encoge ? -110 + hombros : 10} brazoI={encoge ? 110 - hombros : -10} objeto="llave" cara="preocupada" habla={f > 10 && f < 60} />
      <Marlon f={f} x={690} y={655} s={0.85} cara={encoge ? 'sorpresa' : 'feliz'} espejo />
      <Daniela f={f} x={830} y={658} s={0.85} cara="preocupada" espejo brazoI={encoge ? 160 : -10} />
      <Globo x={380} y={20} w={420} lineas={['¡El repuesto', 'no se consigue!']} cola="izq" aparece={10} f={f} />
    </>
  );
};

const LadoLlamada: React.FC<{f: number; calma?: boolean}> = ({f, calma}) => {
  const ring = (f % 30) / 30;
  return (
    <>
      <defs>
        <clipPath id="ladoIzq"><polygon points="0,0 520,0 420,700 0,700" /></clipPath>
        <clipPath id="ladoDer"><polygon points="520,0 940,0 940,700 420,700" /></clipPath>
      </defs>
      <g clipPath="url(#ladoIzq)">
        <rect width={940} height={700} fill={E.cielo} />
        <Montanas color="#A9B98A" y={380} />
        <rect y={480} width={940} height={220} fill="#E3CF95" />
        <Carro f={f} x={150} y={560} s={0.5} humo={calma ? 0.15 : 0.4} />
        <Daniela f={f} x={110} y={660} s={0.82} cara={calma ? 'feliz' : 'preocupada'} />
        <Marlon f={f} x={290} y={662} s={0.9} celular habla={calma ? false : f > 8 && f < 80} cara={calma ? 'feliz' : undefined} />
      </g>
      <g clipPath="url(#ladoDer)">
        <Sala f={f} />
        <Claudia f={f} x={690} y={660} s={0.9} espejo celular shock={!calma && f > 20} habla={calma && f > 10} />
        <Kira f={f} guion={calma ? 'feliz' : 'sorprendida'} y={672} s={0.9} />
        {!calma && f > 20 && [-1, 1].map((k) => <path key={k} d={`M${690 + k * 70},${330 - (f % 8)} l${k * 18},-22 M${690 + k * 82},${360 - (f % 8)} l${k * 24},-8`} stroke={E.tinta} strokeWidth={5} strokeLinecap="round" />)}
      </g>
      <line x1={520} y1={0} x2={420} y2={700} stroke="#fff" strokeWidth={16} />
      <line x1={520} y1={0} x2={420} y2={700} stroke={E.tinta} strokeWidth={4} />
      {!calma && [0, 1].map((i) => (
        <path key={i} d="M0,-30 Q22,0 0,30" fill="none" stroke={E.dorado} strokeWidth={6} strokeLinecap="round" opacity={1 - ((ring + i * 0.5) % 1)} transform={`translate(${380 + ((ring + i * 0.5) % 1) * 30} 400)`} />
      ))}
      {calma ? (
        <>
          {f < 180 ? (
            <Globo x={500} y={20} w={420} lineas={['¡No te preocupes!', 'Estaremos pendientes']} cola="izq" aparece={10} f={f} tam={36} />
          ) : (
            <Globo x={500} y={20} w={420} lineas={['Confíen en Dios,', 'todo va a salir bien']} cola="izq" aparece={180} f={f} tam={36} />
          )}
          {[0, 1, 2].map((i) => {
            const t = ((f + i * 25) % 75) / 75;
            return <path key={i} d="M0,8 C-14,-4 -10,-18 0,-10 C10,-18 14,-4 0,8 Z" fill="#E85D7A" stroke={E.tinta} strokeWidth={2} opacity={1 - t} transform={`translate(${470 + i * 20} ${470 - t * 160}) scale(${1.6 + t})`} />;
          })}
        </>
      ) : (
        <>
          <Globo x={20} y={20} w={400} lineas={['¡Clau, se nos', 'varó el carro!']} cola="der" aparece={6} f={f} tam={36} />
          <Globo x={600} y={40} w={240} lineas={['¡¿Qué?!']} cola="izq" aparece={30} f={f} />
        </>
      )}
    </>
  );
};
const Llamada: React.FC<EscenaProps> = ({f}) => <LadoLlamada f={f} />;
const Tranquilos: React.FC<EscenaProps> = ({f}) => <LadoLlamada f={f} calma />;

const Nevera: React.FC<{x: number; y: number; w: number; h: number; abierta?: boolean; puesto?: boolean}> = ({x, y, w, h, abierta, puesto}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={14} fill="#F5F7F8" {...INK} strokeWidth={5} />
    {abierta ? (
      <>
        <rect x={12} y={14} width={w - 24} height={h - 28} rx={8} fill="#FFFBE6" />
        {[0.28, 0.53, 0.75].map((k) => <line key={k} x1={12} x2={w - 12} y1={h * k} y2={h * k} stroke="#B9C2C9" strokeWidth={5} />)}
        <rect x={26} y={h * 0.53 - 40} width={46} height={38} rx={6} fill="#7CC6E4" stroke={E.tinta} strokeWidth={2.5} />
        <rect x={w - 80} y={h * 0.28 - 36} width={50} height={34} rx={6} fill="#9BD07A" stroke={E.tinta} strokeWidth={2.5} />
        <rect x={w - 90} y={h * 0.75 - 44} width={60} height={42} rx={6} fill={E.dorado} stroke={E.tinta} strokeWidth={2.5} opacity={puesto ? 1 : 0} />
        <path d={`M0,0 L-56,24 L-56,${h - 20} L0,${h} Z`} fill="#E6EAED" {...INK} strokeWidth={4} />
      </>
    ) : (
      <>
        <line x1={4} x2={w - 4} y1={h * 0.36} y2={h * 0.36} stroke={E.tinta} strokeWidth={3} />
        <rect x={w - 26} y={h * 0.14} width={10} height={44} rx={5} fill="#B9C2C9" stroke={E.tinta} strokeWidth={2} />
        <rect x={w - 26} y={h * 0.46} width={10} height={60} rx={5} fill="#B9C2C9" stroke={E.tinta} strokeWidth={2} />
      </>
    )}
  </g>
);

const Residencia: React.FC<EscenaProps> = ({f}) => {
  const lleva = interpolate(f, [15, 75], [0, 1], suave);
  return (
    <>
      <rect width={940} height={700} fill="#EDE4CF" />
      {/* ventana de noche */}
      <rect x={60} y={70} width={260} height={200} rx={8} fill="#1F2A55" {...INK} strokeWidth={6} />
      <circle cx={250} cy={130} r={30} fill="#FFF3B0" />
      <circle cx={262} cy={122} r={26} fill="#1F2A55" />
      {[[100, 120], [150, 200], [200, 100], [290, 220], [120, 230]].map(([sx, sy], i) => (
        <polygon key={i} points={estrella(5, 8 + Math.sin((f + i * 20) / 8) * 2, 3.5)} fill="#FFF3B0" transform={`translate(${sx} ${sy})`} />
      ))}
      <line x1={190} x2={190} y1={70} y2={270} stroke={E.tinta} strokeWidth={6} />
      {/* tablero de llaves de la recepción */}
      <rect x={380} y={90} width={150} height={110} rx={8} fill="#B7A27E" {...INK} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${405 + (i % 3) * 50} ${118 + Math.floor(i / 3) * 46}) rotate(${Math.sin((f + i * 13) / 18) * 6})`}>
          <circle r={5} fill={E.tinta} />
          <rect x={-4} y={4} width={8} height={22} rx={3} fill={E.dorado} stroke={E.tinta} strokeWidth={1.5} />
        </g>
      ))}
      <rect y={560} width={940} height={140} fill="#C9A77A" />
      <line x1={0} x2={940} y1={560} y2={560} {...INK} />
      {/* dos neveras: una cerrada y otra abierta donde guardan la comida */}
      <Nevera x={560} y={290} w={120} h={280} />
      <Nevera x={750} y={250} w={160} h={320} abierta puesto={lleva > 0.95} />
      <Empleada f={f} x={420 + lleva * 230} y={650} s={0.85} objeto={lleva < 0.95 ? 'coca' : undefined} brazoD={lleva >= 0.95 ? -140 + Math.sin(f / 4) * 20 : undefined} habla={f > 80} />
      <Marlon f={f} x={110} y={655} s={0.85} objeto={lleva < 0.3 ? 'nevera' : undefined} brazoD={lleva >= 0.3 ? -140 + Math.sin(f / 4) * 10 : undefined} />
      <Daniela f={f} x={270} y={658} s={0.85} habla={f > 30 && f < 80} />
    </>
  );
};

/** El bus directo que trae el repuesto, con la caja amarrada en el techo. */
const Bus: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => {
  const rebote = Math.abs(Math.sin(f / 3)) * 3;
  return (
    <g transform={`translate(${x} ${y - rebote}) scale(${s})`}>
      <ellipse cx={0} cy={4 + rebote} rx={230} ry={12} fill="#000" opacity={0.15} />
      {/* caja del repuesto */}
      <g transform="translate(-20 -262)">
        <rect x={-70} y={-60} width={140} height={60} rx={6} fill="#C9A06A" {...INK} />
        <path d="M-70,-30 L70,-30" stroke="#8A6239" strokeWidth={4} />
        <g transform={`translate(0 -30) rotate(${f * 3})`}>
          <circle r={16} fill="#9AA3AD" stroke={E.tinta} strokeWidth={3} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x={-4} y={-22} width={8} height={9} fill="#9AA3AD" stroke={E.tinta} strokeWidth={2} transform={`rotate(${a})`} />)}
          <circle r={6} fill="#C9A06A" stroke={E.tinta} strokeWidth={2} />
        </g>
        <text x={0} y={-6} textAnchor="middle" fontFamily={bangers} fontWeight={400} fontSize={20} letterSpacing={2} fill={E.tinta}>REPUESTO</text>
      </g>
      <rect x={-200} y={-262} width={360} height={8} rx={4} fill="#3A3A40" />
      <path d="M-220,-40 L-220,-236 Q-220,-256 -200,-256 L170,-256 Q206,-256 214,-220 L226,-120 L226,-40 Z" fill="#F2C14E" {...INK} />
      <rect x={-220} y={-120} width={446} height={26} fill="#2E8B57" stroke={E.tinta} strokeWidth={3} />
      {[-196, -126, -56, 14, 84].map((wx) => <rect key={wx} x={wx} y={-226} width={58} height={70} rx={8} fill="#CDEBF7" stroke={E.tinta} strokeWidth={3} />)}
      <path d="M156,-226 L196,-226 Q206,-226 208,-214 L214,-156 L156,-156 Z" fill="#CDEBF7" stroke={E.tinta} strokeWidth={3} />
      <rect x={200} y={-90} width={22} height={18} rx={4} fill="#FFF3B0" stroke={E.tinta} strokeWidth={2.5} />
      <text x={0} y={-58} textAnchor="middle" fontFamily={outfit} fontWeight={700} fontSize={26} fill={E.tinta}>DIRECTO · EL COPEY</text>
      {[-140, 150].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-34} r={36} fill="#2B2B33" stroke={E.tinta} strokeWidth={4} />
          <g transform={`rotate(${f * 12} ${wx} -34)`}>
            <circle cx={wx} cy={-34} r={16} fill="#C8CDD3" stroke={E.tinta} strokeWidth={3} />
            <line x1={wx} y1={-48} x2={wx} y2={-20} stroke={E.tinta} strokeWidth={3} />
          </g>
        </g>
      ))}
    </g>
  );
};

/** Buena noticia: el mecánico les avisa que consiguieron el repuesto y que llega mañana en bus directo. */
const Noticia: React.FC<EscenaProps> = ({f}) => {
  const bx = interpolate(f, [0, 120], [-260, 470], {...clamp, easing: Easing.out(Easing.cubic)});
  const inset = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  return (
    <>
      <defs>
        <linearGradient id="atardecer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6A4C93" />
          <stop offset="0.6" stopColor="#F28C5B" />
          <stop offset="1" stopColor="#F9C98A" />
        </linearGradient>
      </defs>
      <rect width={940} height={700} fill="url(#atardecer)" />
      <circle cx={760} cy={360} r={70} fill="#FFD27A" opacity={0.9} />
      <Montanas color="#8F7AA8" y={420} />
      <rect y={470} width={940} height={230} fill="#D9BE84" />
      <rect y={540} width={940} height={110} fill="#5D5F66" />
      <line x1={0} x2={940} y1={540} y2={540} {...INK} />
      <line x1={0} x2={940} y1={650} y2={650} {...INK} />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 120 - 40} y={590} width={64} height={10} rx={4} fill="#F2D35C" />)}
      <Letrero x={860} y={540} texto="El Copey" ancho={150} tam={30} />
      <Bus f={f} x={bx} y={636} s={0.78} />
      {/* el mecánico dando la noticia */}
      <g transform={`translate(170 170) scale(${inset})`}>
        <circle r={130} fill="#DCE1E7" stroke="#fff" strokeWidth={10} />
        <circle r={130} fill="none" stroke={E.tinta} strokeWidth={4} />
        <clipPath id="insetMec"><circle r={126} /></clipPath>
        <g clipPath="url(#insetMec)">
          <Mecanico f={f} x={0} y={260} s={0.95} brazoD={-140 + Math.sin(f / 4) * 18} cara="feliz" habla={f > 10 && f < 90} />
        </g>
      </g>
      <Globo x={320} y={24} w={360} lineas={['¡Conseguimos', 'el repuesto!']} cola="izq" aparece={14} f={f} tam={38} />
      {f > 60 && <Explosion x={770} y={140} R={100} texto={['¡HURRA!']} f={f - 60} aparece={0} tam={40} rot={8} />}
    </>
  );
};

/** Marlon y Daniela dormidos en la cama, soñando con el carro arreglado. */
const Descanso: React.FC<EscenaProps> = ({f}) => {
  const respira = Math.sin(f / 18) * 4;
  const nube = interpolate(f, [30, 50], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const cabeza = (cx: number, cy: number, piel: string, larga: boolean) => (
    <g transform={`translate(${cx} ${cy}) rotate(-12) scale(0.85)`}>
      {larga && <path d="M-40,-30 Q-70,30 -30,60 L30,60 Q60,20 40,-30 Z" fill={PELO_CAFE} stroke={PELO_CAFE_LINEA} strokeWidth={3} />}
      <circle r={42} fill={piel} {...INK} />
      <path d={larga ? 'M-44,4 Q-48,-50 0,-48 Q48,-50 44,4 Q30,-26 0,-28 Q-30,-26 -44,4 Z' : 'M-42,-6 Q-44,-48 0,-46 Q44,-48 42,-6 Q30,-28 0,-30 Q-30,-28 -42,-6 Z'} fill={PELO_CAFE} stroke={PELO_CAFE_LINEA} strokeWidth={3} />
      <path d="M-24,4 Q-16,10 -8,4 M8,4 Q16,10 24,4" fill="none" stroke={E.tinta} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-8,24 Q0,30 8,24" fill="none" stroke={E.tinta} strokeWidth={3} strokeLinecap="round" />
      <circle cx={-28} cy={18} r={6} fill="#F4A3A8" opacity={0.6} />
      <circle cx={28} cy={18} r={6} fill="#F4A3A8" opacity={0.6} />
    </g>
  );
  return (
    <>
      <rect width={940} height={700} fill="#3A3263" />
      {/* ventana con la luna */}
      <rect x={640} y={60} width={240} height={190} rx={8} fill="#1F2A55" stroke="#FFF3B0" strokeWidth={4} />
      <circle cx={790} cy={120} r={30} fill="#FFF3B0" />
      <circle cx={802} cy={112} r={26} fill="#1F2A55" />
      {[[680, 100], [720, 200], [840, 210], [700, 160]].map(([sx, sy], i) => (
        <polygon key={i} points={estrella(5, 8 + Math.sin((f + i * 20) / 8) * 2, 3.5)} fill="#FFF3B0" transform={`translate(${sx} ${sy})`} />
      ))}
      <line x1={760} x2={760} y1={60} y2={250} stroke="#FFF3B0" strokeWidth={4} />
      {/* notica: mañana llega el repuesto */}
      <g transform={`translate(560 330) rotate(${5 + Math.sin(f / 20) * 1.5})`}>
        <rect x={-100} y={-60} width={200} height={120} fill="#FFF0A0" stroke={E.tinta} strokeWidth={3} />
        <circle cx={0} cy={-52} r={7} fill="#D64545" stroke={E.tinta} strokeWidth={2} />
        <text x={0} y={-8} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={34} fill={E.morado}>Lunes:</text>
        <text x={0} y={30} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={30} fill={E.morado}>¡llega el repuesto!</text>
      </g>
      <rect y={600} width={940} height={100} fill="#5A4E86" />
      {/* mesita con lámpara */}
      <rect x={60} y={470} width={90} height={130} rx={6} fill="#8A6239" {...INK} />
      <rect x={95} y={420} width={20} height={50} fill="#C8CDD3" stroke={E.tinta} strokeWidth={3} />
      <path d="M70,420 L140,420 L125,370 L85,370 Z" fill="#FFE9A8" {...INK} />
      <circle cx={105} cy={400} r={70} fill="#FFE9A8" opacity={0.15} />
      {/* cama */}
      <rect x={170} y={430} width={30} height={190} rx={8} fill="#8A6239" {...INK} />
      <rect x={180} y={500} width={580} height={90} rx={10} fill="#fff" {...INK} />
      <rect x={740} y={480} width={24} height={140} rx={8} fill="#8A6239" {...INK} />
      <rect x={196} y={455} width={200} height={56} rx={24} fill="#fff" {...INK} />
      {cabeza(245, 452, '#D9A27A', false)}
      {cabeza(345, 458, E.piel1, true)}
      <path d={`M200,${492 - respira} Q520,${470 - respira} 755,500 L755,590 L200,590 Z`} fill={E.morado} {...INK} />
      <path d={`M200,${512 - respira} Q520,${490 - respira} 755,520`} fill="none" stroke={E.dorado} strokeWidth={6} />
      {/* Zzz */}
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 22) % 66) / 66;
        return <text key={i} x={420 + t * 60 + i * 10} y={430 - t * 120} fontFamily={bangers} fontWeight={400} fontSize={34 + t * 24} fill="#fff" opacity={1 - t}>Z</text>;
      })}
      {/* nube de sueño: el carro rojo arreglado y brillando */}
      <g transform={`translate(260 200) scale(${nube})`}>
        <circle cx={70} cy={150} r={10} fill="#fff" {...INK} strokeWidth={3} />
        <circle cx={40} cy={120} r={16} fill="#fff" {...INK} strokeWidth={3} />
        <ellipse cx={0} cy={20} rx={170} ry={95} fill="#fff" {...INK} />
        <Carro f={f} x={0} y={70} s={0.42} giro={f * 6} />
        {[[-110, -30], [110, -40], [90, 50]].map(([sx, sy], i) => (
          <polygon key={i} points={estrella(4, 16 + Math.sin((f + i * 15) / 6) * 5, 5)} fill={E.dorado} transform={`translate(${sx} ${sy})`} />
        ))}
      </g>
    </>
  );
};

const Final: React.FC<EscenaProps> = ({f}) => {
  const cx = ((f * 3.2) % 1300) - 180;
  return (
    <>
      <rect width={940} height={700} fill={E.morado} />
      <Olas f={f} y={600} ancho={940} color={E.moradoOscuro} amp={10} />
      <Carro f={f} x={cx} y={690} s={0.3} giro={f * 8} caras="feliz" />
      <Claudia f={f} x={430} y={575} s={1.3} saluda />
      <Kira f={f} guion="descansa" y={585} s={1.25} />
      {/* sello de "Continuará…" */}
      <g transform={`translate(735 250) rotate(-8) scale(${0.85 * interpolate(f, [20, 34], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.2))}) * (1 + Math.sin(f / 8) * 0.03)})`}>
        <path d="M-190,-46 L190,-46 L170,0 L190,46 L-190,46 L-170,0 Z" fill={E.dorado} {...INK} strokeWidth={5} />
        <text x={0} y={18} textAnchor="middle" fontFamily={bangers} fontWeight={400} fontSize={56} letterSpacing={4} fill={E.morado}>CONTINUARÁ…</text>
      </g>
    </>
  );
};

/* ================= catálogo de escenas ================= */
type Letra = {familia: string; peso: number; tam: number};
type TextoPortada = {chip: string; l1: string; l2: string; l3: string};
type DefEscena = {comp: React.FC<EscenaProps>; min: number; fondo?: string; titulo: string; letra?: Letra; clave?: number; tipo?: 'normal' | 'portada' | 'cierre' | 'firma'; portada?: TextoPortada};

export const ESCENAS_COMIC: Record<string, DefEscena> = {
  portada: {comp: Portada, min: 100, fondo: '#1F7A8C', titulo: 'Para propietarios que por primera vez van a publicar sus propiedades', tipo: 'portada'},
  emocion: {comp: Emocion, min: 90, fondo: '#B8492F', titulo: '¡Quiero publicarla ya!', letra: {familia: bangers, peso: 400, tam: 104}},
  clave1: {comp: Clave1, min: 90, fondo: '#2E7D62', titulo: 'Abre cuando esté todo listo', letra: {familia: playfair, peso: 900, tam: 64}, clave: 3},
  clave2: {comp: Clave2, min: 90, fondo: '#B56A1F', titulo: 'Tus primeras reservas valen oro', letra: {familia: pacifico, peso: 400, tam: 58}, clave: 4},
  clave3: {comp: Clave3, min: 90, fondo: '#A8345F', titulo: 'Fotos que enamoren', letra: {familia: bangers, peso: 400, tam: 104}, clave: 2},
  clave4: {comp: Clave4, min: 90, fondo: '#2F5D8A', titulo: 'Analiza tu competencia', letra: {familia: playfair, peso: 900, tam: 82}, clave: 1},
  clave5: {comp: Clave5, min: 90, fondo: '#24305E', titulo: 'Ve por Favorito entre huéspedes', letra: {familia: pacifico, peso: 400, tam: 62}, clave: 5},
  cierre: {comp: Cierre, min: 90, fondo: '#1F6E8C', titulo: 'Asesoría personalizada', letra: {familia: bangers, peso: 400, tam: 96}, tipo: 'cierre'},
  firma: {comp: Firma, min: 90, titulo: 'Escríbenos', letra: {familia: pacifico, peso: 400, tam: 80}, tipo: 'firma'},
  /* La travesía de Marlon y Daniela */
  salida: {comp: Salida, min: 100, fondo: '#1F7A8C', titulo: 'La travesía de Marlon y Daniela', tipo: 'portada', portada: {chip: 'CAPÍTULO 1', l1: 'La travesía de', l2: 'Marlon y Daniela', l3: 'rumbo a Santa Marta'}},
  varada: {comp: Varada, min: 130, fondo: '#B8492F', titulo: '¡Se varó!', letra: {familia: bangers, peso: 400, tam: 130}},
  mecanico: {comp: MecanicoEscena, min: 90, fondo: '#2F5D8A', titulo: 'El mecánico', letra: {familia: playfair, peso: 900, tam: 90}},
  llamada: {comp: Llamada, min: 90, fondo: '#A8345F', titulo: '¡Aló, Clau!', letra: {familia: pacifico, peso: 400, tam: 90}},
  tranquilos: {comp: Tranquilos, min: 100, fondo: '#2E7D62', titulo: 'Tranquilo, Marlon', letra: {familia: pacifico, peso: 400, tam: 84}},
  residencia: {comp: Residencia, min: 100, fondo: '#B56A1F', titulo: 'Una mano amiga', letra: {familia: playfair, peso: 900, tam: 90}},
  noticia: {comp: Noticia, min: 130, fondo: '#C2571A', titulo: '¡Buena noticia!', letra: {familia: bangers, peso: 400, tam: 116}},
  descanso: {comp: Descanso, min: 100, fondo: '#24305E', titulo: 'Noche de espera', letra: {familia: bangers, peso: 400, tam: 110}},
  final: {comp: Final, min: 100, titulo: 'Esta travesía apenas comienza…', letra: {familia: pacifico, peso: 400, tam: 64}, tipo: 'firma'},
};

/* ================= motor ================= */
const segundos = (texto: string) => 0.4 + texto.split(/\s+/).filter(Boolean).length * E.porPalabra + 0.6;
const linea = (h: Historia) => {
  let at = 0;
  return h.escenas.map((e, i) => {
    const def = ESCENAS_COMIC[e.escena];
    if (!def) throw new Error(`Escena desconocida en "${h.id}": ${e.escena}`);
    const voz = vozDe(h, i, e.texto);
    const secs = voz ? VOZ_INICIO / FPS + voz.dur + 0.35 : segundos(e.texto);
    const dur = Math.max(def.min, Math.ceil(secs * FPS) + E.entrada);
    const s = {from: at, dur, voz, i, def, ...e};
    at += dur;
    return s;
  });
};
export const framesComic = (h: Historia) => linea(h).reduce((a, s) => a + s.dur, 0) + 30;

const puntos = `radial-gradient(${E.doradoClaro}33 2.5px, transparent 3px)`;

const Encabezado: React.FC<{titulo: string; clave?: number; letra: Letra}> = ({titulo, clave, letra}) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 12], [-60, 0], {...clamp, easing: Easing.out(Easing.back(1.6))});
  const o = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 165, height: 225, display: 'flex', alignItems: 'center', gap: 30, transform: `translateY(${y}px)`, opacity: o}}>
      {clave ? (
        <div style={{flex: 'none', width: 170, height: 170, borderRadius: 85, background: E.dorado, border: `7px solid ${E.blanco}`, boxShadow: `8px 8px 0 ${E.moradoOscuro}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(-8deg)`}}>
          <div style={{fontFamily: hand, fontWeight: 700, fontSize: 44, lineHeight: 1, color: E.morado}}>Clave</div>
          <div style={{fontFamily: bangers, fontWeight: 400, fontSize: 104, lineHeight: 0.85, color: E.morado}}>{clave}</div>
        </div>
      ) : null}
      <div style={{fontFamily: letra.familia, fontWeight: letra.peso, fontSize: letra.tam, letterSpacing: letra.familia === bangers ? 3 : 0, lineHeight: letra.familia === pacifico ? 1.35 : 1.05, color: E.blanco, textShadow: `5px 5px 0 ${E.moradoOscuro}`}}>{titulo}</div>
    </div>
  );
};

const TITULO_GUIA: TextoPortada = {chip: 'GUÍA DE ANFITRIÓN', l1: 'Para propietarios que', l2: 'por primera vez', l3: 'van a publicar sus propiedades'};
const TituloPortada: React.FC<{t?: TextoPortada}> = ({t = TITULO_GUIA}) => {
  const f = useCurrentFrame();
  const a = (d: number) => interpolate(f, [d, d + 12], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 150, height: 470, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <div style={{alignSelf: 'flex-start', background: E.dorado, color: E.morado, fontFamily: outfit, fontWeight: 600, fontSize: 34, letterSpacing: 4, padding: '10px 26px', borderRadius: 999, boxShadow: `6px 6px 0 ${E.moradoOscuro}`, transform: `scale(${a(0)})`, transformOrigin: 'left center'}}>{t.chip}</div>
      <div style={{fontFamily: playfair, fontWeight: 900, fontSize: 82, lineHeight: 1.02, color: E.blanco, marginTop: 26, opacity: a(4), transform: `translateY(${(1 - a(4)) * 30}px)`}}>{t.l1}</div>
      <div style={{fontFamily: pacifico, fontWeight: 400, fontSize: t.l2.length > 15 ? 90 : 104, lineHeight: 1.3, marginTop: t.l2.length > 15 ? 14 : 0, color: E.dorado, transform: `rotate(-4deg) scale(${a(12)})`, transformOrigin: 'left center', textShadow: `6px 6px 0 ${E.moradoOscuro}`}}>{t.l2}</div>
      <div style={{fontFamily: bangers, fontWeight: 400, fontSize: 74, letterSpacing: 3, lineHeight: 1.05, color: E.blanco, marginTop: 4, opacity: a(20), transform: `translateY(${(1 - a(20)) * 30}px)`}}>{t.l3}</div>
    </div>
  );
};

const Vineta: React.FC<{def: DefEscena; top: number; height: number}> = ({def, top, height}) => {
  const f = useCurrentFrame();
  const k = spring({frame: f - 2, fps: FPS, config: {damping: 13}});
  const Scene = def.comp;
  return (
    <div style={{position: 'absolute', left: 60, top, width: 960, height, transform: `scale(${0.9 + k * 0.1}) rotate(${(1 - k) * -2}deg)`, borderRadius: 26, border: `8px solid ${E.blanco}`, boxShadow: `14px 14px 0 ${E.moradoOscuro}`, overflow: 'hidden', background: E.blanco}}>
      <svg viewBox={`0 ${def.tipo === 'cierre' ? 60 : 0} 940 ${def.tipo === 'cierre' ? 640 : 700}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <Scene f={f} />
      </svg>
    </div>
  );
};

const Recuadro: React.FC<{texto: string; voz?: LineaVoz; top: number; height: number; tamMax?: number}> = ({texto, voz, top, height, tamMax = 70}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const words = texto.split(/\s+/).filter(Boolean);
  const largo = texto.length;
  const tam = Math.min(tamMax, largo > 170 ? 48 : largo > 120 ? 54 : largo > 70 ? 58 : 70);
  const o = interpolate(f, [6, 16], [0, 1], clamp);
  const y = interpolate(f, [6, 16], [40, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 60, top, width: 960, minHeight: height, opacity: o, transform: `translateY(${y}px)`, background: E.blanco, borderRadius: 22, border: `6px solid ${E.dorado}`, boxShadow: `10px 10px 0 ${E.moradoOscuro}`, padding: '30px 40px', boxSizing: 'border-box', display: 'flex', alignItems: 'center'}}>
      <div style={{fontFamily: baloo, fontWeight: 600, fontSize: tam * 1.04, lineHeight: 1.22, color: E.morado}}>
        {words.map((w, i) => {
          const at = voz ? VOZ_INICIO / FPS + momentoPalabra(voz, i, words.length) : 0.5 + i * E.porPalabra;
          return (
            <span key={i} style={{color: t >= at ? E.morado : E.apagado}}>
              {w}{' '}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Plataformas: React.FC<{top: number}> = ({top}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', gap: 16}}>
      {['airbnb', 'booking', 'despegar', 'expedia'].map((p, i) => {
        const k = spring({frame: f - 30 - i * 8, fps: FPS, config: {damping: 10}});
        return (
          <div key={p} style={{flex: 1, height: 110, background: E.blanco, borderRadius: 20, boxShadow: `8px 8px 0 ${E.moradoOscuro}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, boxSizing: 'border-box', transform: `scale(${k})`}}>
            <Img src={staticFile(`img/plataformas/${p}.svg`)} style={{width: '100%', height: 64, objectFit: 'contain'}} />
          </div>
        );
      })}
    </div>
  );
};

const Contacto: React.FC<{top: number}> = ({top}) => {
  const f = useCurrentFrame();
  const k = spring({frame: f - 20, fps: FPS, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
      <Img src={staticFile('img/logo.jpeg')} style={{width: 300, borderRadius: 28, border: `5px solid ${E.dorado}`}} />
      <div style={{fontFamily: pacifico, fontWeight: 400, fontSize: 50, lineHeight: 1.2, color: E.blanco, textAlign: 'center'}}>Your host, Clau Moreno</div>
      <div style={{fontFamily: baloo, fontWeight: 700, fontSize: 56, color: E.dorado}}>304 673 6241</div>
      <div style={{fontFamily: outfit, fontWeight: 500, fontSize: 38, color: E.doradoClaro}}>77rentals.com</div>
    </div>
  );
};

const Escena: React.FC<{def: DefEscena; texto: string; voz?: LineaVoz}> = ({def, texto, voz}) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, E.entrada], [1080, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateX(${x}px)`, background: def.fondo ?? E.morado, backgroundImage: puntos, backgroundSize: '26px 26px', boxShadow: '-20px 0 40px rgba(0,0,0,.35)'}}>
      {def.tipo === 'portada' ? <TituloPortada t={def.portada} /> : <Encabezado titulo={def.titulo} clave={def.clave} letra={def.letra ?? {familia: playfair, peso: 900, tam: 70}} />}
      {def.tipo === 'portada' ? (
        <>
          <Vineta def={def} top={680} height={580} />
          <Recuadro texto={texto} voz={voz} top={1295} height={290} tamMax={58} />
        </>
      ) : def.tipo === 'firma' ? (
        <>
          <Vineta def={def} top={410} height={470} />
          <Recuadro texto={texto} voz={voz} top={910} height={200} />
          <Contacto top={1265} />
        </>
      ) : def.tipo === 'cierre' ? (
        <>
          <Vineta def={def} top={410} height={560} />
          <Recuadro texto={texto} voz={voz} top={1000} height={400} tamMax={58} />
          <Plataformas top={1440} />
        </>
      ) : (
        <>
          <Vineta def={def} top={410} height={745} />
          <Recuadro texto={texto} voz={voz} top={1190} height={420} />
        </>
      )}
      {def.tipo !== 'firma' && <div style={{position: 'absolute', right: 60, bottom: 150, fontFamily: outfit, fontWeight: 600, fontSize: 30, color: E.doradoClaro, letterSpacing: 2}}>77Rentals</div>}
    </AbsoluteFill>
  );
};

export const Comic: React.FC<{historia: Historia}> = ({historia: h}) => {
  const {durationInFrames} = useVideoConfig();
  // el logo de la chaqueta de Claudia es una imagen dentro del SVG: esperamos a que cargue antes de dibujar
  const [esperaLogo] = React.useState(() => delayRender('logo de la chaqueta'));
  React.useEffect(() => {
    const img = new Image();
    img.onload = img.onerror = () => continueRender(esperaLogo);
    img.src = staticFile('img/logo.jpeg');
  }, [esperaLogo]);
  const musica = h.musica !== false && getStaticFiles().some((s) => s.name === 'musica-comic.mp3');
  const v = tieneVoz(h) ? 0.12 : 0.32;
  const lin = linea(h);
  return (
    <AbsoluteFill style={{background: E.morado}}>
      {lin.map((s) => (
        <Sequence key={s.i} from={s.from} durationInFrames={s.i < lin.length - 1 ? s.dur + E.entrada : durationInFrames - s.from}>
          <Escena def={s.def} texto={s.texto} voz={s.voz} />
          {s.voz && (
            <Sequence from={VOZ_INICIO}>
              <Narracion id={h.id} i={s.i} />
            </Sequence>
          )}
        </Sequence>
      ))}
      {musica && <Audio src={staticFile('musica-comic.mp3')} volume={(f) => interpolate(f, [0, 15, durationInFrames - 45, durationInFrames], [0, v, v, 0], clamp)} />}
    </AbsoluteFill>
  );
};
