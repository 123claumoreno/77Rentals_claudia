/* ESTILO CÓMIC: Claudia's own comic-book style for personal stories.
   Each scene is one big comic panel (thick black border, halftone dots, pop colours) that slams in,
   with a yellow narration box on top whose words pop in as they are said, plus sound-effect bursts.
   Voice works as in every style (src/motor/voz.ts). */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Narracion, momentoPalabra, tieneVoz, vozDe, type LineaVoz} from '../../motor/voz';
import type {Historia} from '../../historias/tipos';
import {Persona, type Look} from './Personas';

/* fonts served from public/fonts (the renderer can't fetch Google Fonts through the cloud proxy) */
const bangers = 'ComicBangers';
const comic = 'ComicNeueLocal';
if (typeof document !== 'undefined') {
  const h = delayRender('comic fonts');
  Promise.all([
    new FontFace(bangers, `url(${staticFile('fonts/bangers.woff2')})`).load(),
    new FontFace(comic, `url(${staticFile('fonts/comicneue-700.woff2')})`, {weight: '700'}).load(),
  ])
    .then((fs) => fs.forEach((x) => document.fonts.add(x)))
    .finally(() => continueRender(h));
}

const FPS = 30;
const INK = '#22161C';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const W = 980;
const H = 1150;

export const ESTILO = {
  papel: '#FFF6E5',
  caja: '#FFE45C',
  porPalabra: 0.3,
  /** narrator speed: 1.32 = a bit faster, influencer style (keeps the voice's pitch) */
  ritmoVoz: 1.32,
  /** frames before the voice starts, and seconds of pause after each line */
  vozInicio: 3,
  pausa: 0.1,
};

/* ---------------- small comic pieces ---------------- */
const pop = (f: number, at: number, fps = FPS) => spring({frame: f - at, fps, config: {damping: 9, stiffness: 160}});

const Puntos: React.FC<{color: string; id: string; r?: number; op?: number}> = ({color, id, r = 5, op = 0.35}) => (
  <>
    <defs>
      <pattern id={id} width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx={11} cy={11} r={r} fill={color} opacity={op} />
      </pattern>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);

const Rayos: React.FC<{color: string; cx?: number; cy?: number}> = ({color, cx = W / 2, cy = H / 2}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`rotate(${f * 0.3}, ${cx}, ${cy})`}>
      {Array.from({length: 18}).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const b = a + Math.PI / 30;
        const R = 1600;
        return <path key={i} d={`M${cx},${cy} L${cx + Math.cos(a) * R},${cy + Math.sin(a) * R} L${cx + Math.cos(b) * R},${cy + Math.sin(b) * R} Z`} fill={color} />;
      })}
    </g>
  );
};

const estrella = (cx: number, cy: number, r1: number, r2: number, n = 12) =>
  Array.from({length: n * 2})
    .map((_, i) => {
      const r = i % 2 ? r2 : r1;
      const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
      return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
    })
    .join(' ') + ' Z';

/** sound-effect burst: BANG-style word on a spiky star */
const Sfx: React.FC<{x: number; y: number; texto: string; at: number; size?: number; color?: string; fondo?: string; rot?: number; sinEstrella?: boolean}> = ({
  x, y, texto, at, size = 110, color = '#FFE45C', fondo = '#FF3B3B', rot = -8, sinEstrella,
}) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  if (f < at) return null;
  const wob = Math.sin((f - at) / 3) * 2;
  const w = texto.length * size * 0.42 + 60;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot + wob}) scale(${p})`}>
      {!sinEstrella && <path d={estrella(0, 0, w * 0.62, w * 0.45, 14)} fill={fondo} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
      <text textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={size} fill={color} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke" letterSpacing={2}>
        {texto}
      </text>
    </g>
  );
};

/** speech bubble with a tail pointing at (tx, ty) */
const Globo: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; at: number; lineas: string[]; size?: number; pensando?: boolean}> = ({
  x, y, w, h, tx, ty, at, lineas, size = 46, pensando,
}) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  if (f < at) return null;
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${p}) translate(${-cx}, ${-cy})`}>
      {pensando ? (
        <>
          {[0.25, 0.5, 0.72].map((k, i) => (
            <circle key={i} cx={tx + (cx - tx) * k * 0.6} cy={ty + (y + h - ty) * k * 0.9} r={10 + i * 8} fill="#fff" stroke={INK} strokeWidth={6} />
          ))}
          <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} fill="#fff" stroke={INK} strokeWidth={7} />
        </>
      ) : (
        <>
          <path d={`M${cx - 40},${y + h - 20} L${tx},${ty} L${cx + 30},${y + h - 14} Z`} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} fill="#fff" stroke={INK} strokeWidth={7} />
          <path d={`M${cx - 34},${y + h - 22} L${cx + 26},${y + h - 18}`} stroke="#fff" strokeWidth={12} />
        </>
      )}
      {lineas.map((l, i) => (
        <text key={i} x={cx} y={cy + (i - (lineas.length - 1) / 2) * size * 1.15} textAnchor="middle" dominantBaseline="central" fontFamily={comic} fontWeight={700} fontSize={size} fill={INK}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Escritorio: React.FC<{y?: number}> = ({y = 860}) => (
  <g>
    <rect x={-20} y={y} width={W + 40} height={H - y + 20} fill="#B9784A" stroke={INK} strokeWidth={8} />
    <rect x={-20} y={y} width={W + 40} height={34} fill="#D39563" stroke={INK} strokeWidth={8} />
    <path d={`M0,${y + 90} L${W},${y + 110} M0,${y + 190} L${W},${y + 200}`} stroke="#9A5F36" strokeWidth={5} />
  </g>
);

const Monitor: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => (
  <g>
    <rect x={x + w / 2 - 30} y={y + h} width={60} height={70} fill="#555" stroke={INK} strokeWidth={6} />
    <rect x={x + w / 2 - 110} y={y + h + 62} width={220} height={22} rx={8} fill="#666" stroke={INK} strokeWidth={6} />
    <rect x={x} y={y} width={w} height={h} rx={18} fill="#2E2E3A" stroke={INK} strokeWidth={8} />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} rx={8} fill="#F4FAFF" />
    <g transform={`translate(${x + 18}, ${y + 18})`}>{children}</g>
  </g>
);

const Check: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path d={`M${x},${y} l${14 * s},${16 * s} l${30 * s},${-36 * s}`} fill="none" stroke="#1FA34A" strokeWidth={10 * s} strokeLinecap="round" strokeLinejoin="round" />
);

/* ---------------- the scenes (each draws inside a 980 x 1180 panel) ---------------- */
const Portada: React.FC = () => {
  const f = useCurrentFrame();
  const edificio = pop(f, 4);
  const camina = interpolate(f, [10, 70], [1000, 620], {...clamp, easing: Easing.out(Easing.quad)});
  return (
    <>
      <rect width={W} height={H} fill="#7FD3F0" />
      <Puntos color="#fff" id="pp" />
      <circle cx={820} cy={170} r={70} fill="#FFE45C" stroke={INK} strokeWidth={7} />
      {[[140, 150], [470, 110]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x + Math.sin((f + i * 30) / 30) * 12}, ${y})`}>
          <ellipse cx={0} cy={0} rx={90} ry={38} fill="#fff" stroke={INK} strokeWidth={6} />
          <ellipse cx={-40} cy={-20} rx={50} ry={34} fill="#fff" stroke={INK} strokeWidth={6} />
          <ellipse cx={-10} cy={6} rx={92} ry={34} fill="#fff" />
        </g>
      ))}
      {/* green hills of the Sabana */}
      <path d={`M0,820 Q240,700 480,800 T${W},780 L${W},${H} L0,${H} Z`} fill="#7BC96F" stroke={INK} strokeWidth={7} />
      <path d={`M0,900 Q300,840 600,910 T${W},880 L${W},${H} L0,${H} Z`} fill="#5DB35A" stroke={INK} strokeWidth={7} />
      {/* the school */}
      <g transform={`translate(${W / 2 - 40}, 860) scale(${edificio}) translate(${-(W / 2 - 40)}, -860)`}>
        <rect x={130} y={500} width={640} height={360} fill="#D9744A" stroke={INK} strokeWidth={8} />
        <path d="M110,505 L450,330 L790,505 Z" fill="#9C3D2E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={450} cy={440} r={46} fill="#fff" stroke={INK} strokeWidth={7} />
        <path d={`M450,440 L450,408 M450,440 L${450 + Math.cos(f / 8) * 26},${440 + Math.sin(f / 8) * 26}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) =>
            c === 1 || c === 2 ? null : (
              <rect key={`${c}${r}`} x={170 + c * 150} y={560 + r * 140} width={100} height={100} fill="#BFE8F7" stroke={INK} strokeWidth={6} />
            ),
          ),
        )}
        <rect x={385} y={680} width={130} height={180} rx={10} fill="#6B3A2A" stroke={INK} strokeWidth={7} />
        <rect x={300} y={540} width={300} height={74} rx={10} fill="#FFF6E5" stroke={INK} strokeWidth={6} />
        <text x={450} y={578} textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={50} fill={INK} letterSpacing={2}>
          SCHOOL · CAJICÁ
        </text>
        {/* flag of Colombia */}
        <rect x={780} y={330} width={10} height={530} fill="#777" stroke={INK} strokeWidth={4} />
        <g transform={`translate(790, 340) skewY(${Math.sin(f / 6) * 4})`}>
          <rect width={130} height={44} fill="#FCD116" stroke={INK} strokeWidth={4} />
          <rect y={44} width={130} height={22} fill="#003893" stroke={INK} strokeWidth={4} />
          <rect y={66} width={130} height={22} fill="#CE1126" stroke={INK} strokeWidth={4} />
        </g>
      </g>
      <Persona x={camina} y={700} s={0.42} gesto="sonrisa" brazoDer={-20 + Math.sin(f / 5) * 18} brazoIzq={10 - Math.sin(f / 5) * 18} />
      <Sfx x={320} y={290} texto="ONCE UPON A TIME..." at={2} size={86} sinEstrella rot={-5} color="#fff" />
    </>
  );
};

const Claudia: React.FC = () => {
  const f = useCurrentFrame();
  const entra = pop(f, 0);
  return (
    <>
      <rect width={W} height={H} fill="#FF7EB6" />
      <Rayos color="#FF9DC8" cy={520} />
      <Puntos color="#fff" id="pc" op={0.25} />
      <g transform={`translate(${W / 2}, 1100) scale(${entra}) translate(${-W / 2}, -1100)`}>
        <Persona x={290} y={150} s={1} gesto="picara" brazoDer={150 + Math.sin(f / 4) * 12} />
      </g>
      {[[150, 470], [860, 260], [720, 1030], [110, 1050], [180, 180], [830, 640]].map(([x, y], i) => (
        <path key={i} d={estrella(x, y, 34, 10, 4)} fill="#fff" stroke={INK} strokeWidth={4} transform={`rotate(${f * 3 + i * 40}, ${x}, ${y}) scale(1)`} opacity={0.6 + 0.4 * Math.sin(f / 5 + i)} />
      ))}
    </>
  );
};

const Examen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <rect width={W} height={H} fill="#B8E3FF" />
      <Puntos color="#5AA9E6" id="pe" op={0.3} />
      {/* wall clock and calendar */}
      <g transform="translate(130, 150)">
        <circle r={70} fill="#fff" stroke={INK} strokeWidth={7} />
        <path d={`M0,0 L0,-46 M0,0 L${Math.cos(f / 6) * 38},${Math.sin(f / 6) * 38}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </g>
      <g transform="translate(250, 80) rotate(-4)">
        <rect width={180} height={170} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect width={180} height={46} rx={10} fill="#E5262E" stroke={INK} strokeWidth={6} />
        <text x={90} y={112} textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={58} fill={INK}>
          EXAM
        </text>
        <ellipse cx={90} cy={112} rx={80} ry={44} fill="none" stroke="#E5262E" strokeWidth={6} opacity={interpolate(f, [20, 30], [0, 1], clamp)} />
      </g>
      <Monitor x={40} y={340} w={470} h={360}>
        <rect width={434} height={70} fill="#1E3A8A" />
        <text x={217} y={36} textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={44} fill="#fff" letterSpacing={2}>
          CAMBRIDGE ENGLISH
        </text>
        <text x={217} y={118} textAnchor="middle" fontFamily={comic} fontWeight={700} fontSize={36} fill={INK}>
          Listening · Part 1
        </text>
        {Array.from({length: 13}).map((_, i) => {
          const h = 30 + Math.abs(Math.sin(f / 3 + i * 0.9)) * 90;
          return <rect key={i} x={40 + i * 28} y={235 - h / 2} width={16} height={h} rx={8} fill="#FF5DA2" />;
        })}
      </Monitor>
      <Persona x={540} y={250} s={0.82} gesto="nervios" audifonos brazoIzq={40} brazoDer={12} />
      <Escritorio y={880} />
      {/* keyboard and pencil */}
      <rect x={80} y={930} width={420} height={80} rx={10} fill="#ddd" stroke={INK} strokeWidth={6} />
      {Array.from({length: 18}).map((_, i) => (
        <rect key={i} x={100 + (i % 9) * 44} y={945 + Math.floor(i / 9) * 30} width={34} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
      ))}
      <g transform="translate(640, 990) rotate(-14)">
        <rect width={220} height={26} fill="#FFD23F" stroke={INK} strokeWidth={5} />
        <path d="M220,0 L262,13 L220,26 Z" fill="#F4C9A0" stroke={INK} strokeWidth={5} />
      </g>
      <Sfx x={800} y={190} texto="BIG DAY!" at={22} size={80} />
    </>
  );
};

const Speaking: React.FC = () => {
  const f = useCurrentFrame();
  const temas = ['TRAVEL', 'FOOD', 'SPORTS', 'SHOPPING'];
  const elige = 60;
  return (
    <>
      <rect width={W} height={H} fill="#C5F0C0" />
      <Puntos color="#4FB06A" id="ps" op={0.3} />
      <Monitor x={70} y={60} w={840} h={420}>
        <rect width={804} height={80} fill="#1E3A8A" />
        <text x={402} y={42} textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={52} fill="#fff" letterSpacing={2}>
          FINAL PART · SPEAKING
        </text>
        <text x={402} y={150} textAnchor="middle" fontFamily={comic} fontWeight={700} fontSize={46} fill={INK}>
          Choose a topic.
        </text>
        <text x={402} y={210} textAnchor="middle" fontFamily={comic} fontWeight={700} fontSize={46} fill={INK}>
          Talk continuously for:
        </text>
        <text x={402} y={300} textAnchor="middle" fontFamily={bangers} fontSize={110} fill="#E5262E" stroke={INK} strokeWidth={4} paintOrder="stroke">
          5:00
        </text>
      </Monitor>
      {temas.map((t, i) => {
        const p = pop(f, 12 + i * 7);
        if (f < 12 + i * 7) return null;
        const yes = t === 'SHOPPING';
        const glow = yes && f > elige ? pop(f, elige) : 0;
        const fade = !yes && f > elige ? 0.35 : 1;
        const x = 60 + (i % 2) * 260;
        const y = 640 + Math.floor(i / 2) * 170;
        return (
          <g key={t} opacity={fade} transform={`translate(${x + 115}, ${y + 60}) scale(${p * (1 + glow * 0.18)}) rotate(${(i % 2 ? 3 : -3) + glow * -6})`}>
            {yes && f > elige && <path d={estrella(0, 0, 150, 125, 14)} fill="#FFE45C" stroke={INK} strokeWidth={6} />}
            <rect x={-115} y={-60} width={230} height={120} rx={16} fill={yes && f > elige ? '#FF5DA2' : '#fff'} stroke={INK} strokeWidth={7} />
            <text textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={t.length > 6 ? 50 : 58} fill={INK} letterSpacing={1}>
              {t}
            </text>
          </g>
        );
      })}
      <Persona x={600} y={560} s={0.66} gesto={f > elige ? 'picara' : 'nervios'} audifonos brazoIzq={f > elige ? 120 : 20} />
      <Escritorio y={1050} />
    </>
  );
};

const Shopping: React.FC = () => {
  const f = useCurrentFrame();
  const cambio = 118; // when the narrator says "Victoria's Secret"
  const k = interpolate(f, [cambio, cambio + 10], [0, 1], clamp);
  return (
    <>
      <rect width={W} height={H} fill="#8B3FA1" />
      <Rayos color="#A55BBB" cx={490} cy={360} />
      <Puntos color="#fff" id="psh" op={0.18} />
      <Globo x={70} y={40} w={840} h={600} tx={520} ty={780} at={4} lineas={[]} pensando />
      {/* ordinary shopping bags... */}
      <g opacity={1 - k} transform={`translate(0, ${k * 40})`}>
        {[['#3EC6E0', 230], ['#FFD23F', 420], ['#7BC96F', 610]].map(([c, x], i) => (
          <g key={i} transform={`translate(${x}, ${250 + Math.sin((f + i * 10) / 6) * 10}) scale(${pop(f, 8 + i * 5)})`}>
            <path d="M-60,-40 Q-60,-110 0,-110 Q60,-110 60,-40" fill="none" stroke={INK} strokeWidth={9} />
            <rect x={-90} y={-50} width={180} height={210} rx={10} fill={c as string} stroke={INK} strokeWidth={7} />
          </g>
        ))}
        <text x={490} y={520} textAnchor="middle" fontFamily={bangers} fontSize={70} fill={INK} letterSpacing={2}>
          SHOPPING!
        </text>
      </g>
      {/* ...that turn into the pink striped bag */}
      <g opacity={k} transform={`translate(490, 300) scale(${f > cambio ? pop(f, cambio) : 0}) rotate(${Math.sin(f / 5) * 4})`}>
        <path d="M-80,-70 Q-80,-160 0,-160 Q80,-160 80,-70" fill="none" stroke={INK} strokeWidth={11} />
        <defs>
          <pattern id="rayas" width={36} height={10} patternUnits="userSpaceOnUse">
            <rect width={18} height={10} fill="#FF7EB6" />
            <rect x={18} width={18} height={10} fill="#FFC4DD" />
          </pattern>
        </defs>
        <rect x={-140} y={-80} width={280} height={290} rx={12} fill="url(#rayas)" stroke={INK} strokeWidth={8} />
        <path d="M-40,-80 Q-60,-30 0,-40 Q60,-30 40,-80 M0,-40 L-30,10 M0,-40 L30,10" fill="#E5262E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cy={-40} r={16} fill="#E5262E" stroke={INK} strokeWidth={6} />
        {[[-80, 120], [70, 80], [0, 160]].map(([x, y], i) => (
          <path key={i} d={`M${x},${y} c-14,-22 -44,-6 -28,16 l28,26 l28,-26 c16,-22 -14,-38 -28,-16 Z`} fill="#E5262E" stroke={INK} strokeWidth={4} />
        ))}
      </g>
      <Persona x={500} y={640} s={0.58} gesto={f > cambio ? 'susto' : 'sonrisa'} brazoIzq={f > cambio ? 150 : 10} brazoDer={f > cambio ? 150 : 10} />
      <Sfx x={430} y={700} texto="!?" at={cambio + 4} size={150} sinEstrella color="#FFE45C" rot={-12} />
      <Sfx x={240} y={930} texto="UH-OH..." at={cambio + 14} size={92} fondo="#FFE45C" color="#FF5DA2" />
    </>
  );
};

const Sudor: React.FC = () => {
  const f = useCurrentFrame();
  // the timer barely moves: that's the joke
  const restan = 300 - Math.floor(f / 40);
  const mm = Math.floor(restan / 60);
  const ss = String(restan % 60).padStart(2, '0');
  const caracol = interpolate(f, [0, 200], [120, 330], clamp);
  return (
    <>
      <rect width={W} height={H} fill="#FF9F43" />
      <Rayos color="#FFB367" cy={300} />
      <Puntos color="#fff" id="psu" op={0.2} />
      <g transform="translate(490, 230)">
        <rect x={-300} y={-140} width={600} height={260} rx={30} fill="#22161C" stroke={INK} strokeWidth={8} />
        <rect x={-280} y={-120} width={560} height={220} rx={20} fill="#3B0D0D" />
        <text y={-6} textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={200} fill="#FF4D4D" letterSpacing={8}>
          {mm}:{ss}
        </text>
        {/* a snail crawling across the timer */}
        <g transform={`translate(${caracol - 300}, -150)`}>
          <ellipse cx={0} cy={0} rx={46} ry={14} fill="#C9E265" stroke={INK} strokeWidth={5} />
          <circle cx={-6} cy={-28} r={30} fill="#D39563" stroke={INK} strokeWidth={5} />
          <path d="M-6,-28 m-14,0 a14,14 0 1 1 14,14 a8,8 0 1 1 -6,-8" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M38,-6 L48,-32 M44,-4 L60,-26" stroke={INK} strokeWidth={4} />
        </g>
      </g>
      <Persona x={110} y={470} s={0.66} gesto="nervios" brazoIzq={30 + Math.sin(f / 3) * 30} brazoDer={40 + Math.cos(f / 3) * 30} />
      <Globo x={430} y={470} w={510} h={300} tx={380} ty={620} at={10} lineas={['...and the lace...', 'the colours...', 'the comfort...']} size={44} />
      <Sfx x={720} y={920} texto="GULP!" at={36} size={120} fondo="#3EC6E0" />
      <Sfx x={430} y={1080} texto="BLAH BLAH BLAH" at={70} size={60} sinEstrella color="#fff" rot={4} />
    </>
  );
};

const Resultado: React.FC = () => {
  const f = useCurrentFrame();
  const sello = 34;
  const items = ['GRAMMAR', 'VOCABULARY', 'FLUENCY'];
  return (
    <>
      <rect width={W} height={H} fill="#7BC96F" />
      <Rayos color="#95D88A" cy={500} />
      <Puntos color="#fff" id="pr" op={0.22} />
      <g transform="translate(70, 90) rotate(-2)">
        <rect width={480} height={380} rx={16} fill="#fff" stroke={INK} strokeWidth={8} />
        {items.map((t, i) => (
          <g key={t} opacity={f > 8 + i * 8 ? 1 : 0}>
            <rect x={36} y={50 + i * 110} width={60} height={60} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
            {f > 12 + i * 8 && <Check x={46} y={82 + i * 110} s={1} />}
            <text x={120} y={80 + i * 110} dominantBaseline="central" fontFamily={bangers} fontSize={58} fill={INK} letterSpacing={2}>
              {t}
            </text>
          </g>
        ))}
      </g>
      <Persona x={560} y={260} s={0.86} gesto="risa" brazoIzq={155} brazoDer={155} rebote={14} />
      {f > sello && (
        <g transform={`translate(330, 760) rotate(-14) scale(${interpolate(f, [sello, sello + 6], [2.4, 1], {...clamp, easing: Easing.in(Easing.quad)})})`}>
          <rect x={-250} y={-90} width={500} height={180} rx={20} fill="#fff" stroke="#1FA34A" strokeWidth={14} />
          <text textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={150} fill="#1FA34A" letterSpacing={6}>
            PASSED!
          </text>
        </g>
      )}
      {f > sello &&
        Array.from({length: 26}).map((_, i) => {
          const t = f - sello;
          const x = (i * 137) % W;
          const y = -40 + t * (9 + (i % 5) * 2) + ((i * 53) % 200) - 200;
          return <rect key={i} x={x} y={y} width={22} height={34} fill={['#FFE45C', '#FF5DA2', '#3EC6E0', '#8B3FA1'][i % 4]} stroke={INK} strokeWidth={3} transform={`rotate(${t * 9 + i * 30}, ${x + 11}, ${y + 17})`} />;
        })}
    </>
  );
};

const Mentora: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <rect width={W} height={H} fill="#FFE45C" />
      <Puntos color="#FF9F43" id="pm" op={0.35} />
      <Persona x={30} y={330} s={0.8} quien="mentora" gesto="picara" brazoDer={70} fase={30} />
      {/* the mentor's sheet */}
      <g transform={`translate(330, 690) rotate(${-8 + Math.sin(f / 8) * 3})`}>
        <rect width={170} height={210} rx={6} fill="#fff" stroke={INK} strokeWidth={6} />
        <text x={85} y={40} textAnchor="middle" fontFamily={bangers} fontSize={30} fill={INK}>
          TOPIC:
        </text>
        <path d="M120,110 c-12,-18 -36,-5 -23,13 l23,21 l23,-21 c13,-18 -11,-31 -23,-13 Z" fill="#E5262E" stroke={INK} strokeWidth={4} transform="translate(-35, 0)" />
        <path d="M30,170 L140,170 M30,192 L110,192" stroke="#999" strokeWidth={6} strokeLinecap="round" />
      </g>
      <Persona x={600} y={330} s={0.8} gesto="pena" brazoIzq={14} brazoDer={14} />
      <Globo x={40} y={50} w={600} h={250} tx={210} ty={360} at={8} lineas={['So...', "Victoria's Secret, huh?"]} size={50} />
      <Sfx x={790} y={190} texto="BUSTED!" at={34} size={96} fondo="#FF5DA2" />
    </>
  );
};

/* the other teachers at the meeting (made-up looks, just to fill the room) */
const PROFES: Look[] = [
  {pelo: '#1E1410', peinado: 'corto', saco: '#E07A3F', solapa: '#B85E2C', pantalon: '#3A3A48', piel: '#C68B5E'},
  {pelo: '#8A4B2A', peinado: 'cola', saco: '#3E6FD1', solapa: '#2D55A8', pantalon: '#2A2A38', piel: '#F2C7A0'},
  {pelo: '#555', peinado: 'corto', saco: '#7A8B3C', solapa: '#5E6D2C', pantalon: '#4A3F35', piel: '#E3B48C', gafas: true},
  {pelo: '#2A1A14', peinado: 'bob', saco: '#D64C6E', solapa: '#B03656', pantalon: '#2E2A3A', piel: '#A86F4C'},
  {pelo: '#C9A24A', peinado: 'cola', saco: '#5B5B8F', solapa: '#44446E', pantalon: '#333', piel: '#F5D2B5'},
];

const Fin: React.FC = () => {
  const f = useCurrentFrame();
  const fin = 72; // when the narrator says "The end"
  // back row: small, heads between y 300 and 400; front row: heads between 450 and 620.
  // The laughs stay above y 240, so they never cover a face.
  const atras = [
    {x: 10, look: PROFES[0]},
    {x: 230, look: PROFES[1]},
    {x: 590, look: PROFES[2]},
    {x: 800, look: PROFES[3]},
  ];
  return (
    <>
      <rect width={W} height={H} fill="#FF7EB6" />
      <Rayos color="#FF9DC8" cy={620} />
      <Puntos color="#fff" id="pf" op={0.25} />
      {atras.map((p, i) => (
        <Persona key={i} x={p.x} y={290} s={0.43} look={p.look} gesto="risa" rebote={10} fase={i * 9} brazoIzq={20} brazoDer={i % 2 ? 140 : 25} />
      ))}
      <Persona x={410} y={262} s={0.4} look={PROFES[4]} gesto="risa" rebote={10} fase={5} brazoIzq={150} />
      <Persona x={20} y={440} s={0.64} quien="mentora" gesto="risa" rebote={14} brazoDer={40} fase={7} />
      <Persona x={360} y={440} s={0.66} gesto="risa" rebote={14} brazoIzq={40} brazoDer={30} />
      <Persona x={700} y={440} s={0.64} look={{...PROFES[0], peinado: 'cola', pelo: '#3B2A20', saco: '#8B3FA1', solapa: '#6E2F80', piel: '#D9A27C'}} gesto="risa" rebote={14} fase={13} brazoIzq={30} />
      <Sfx x={170} y={115} texto="HA HA!" at={4} size={44} fondo="#FFE45C" color="#FF5DA2" rot={-10} />
      <Sfx x={490} y={105} texto="JA JA JA!" at={12} size={44} fondo="#3EC6E0" color="#FFE45C" rot={4} />
      <Sfx x={810} y={115} texto="HA HA!" at={20} size={44} fondo="#FFE45C" color="#FF5DA2" rot={10} />
      {f > fin && (
        <g transform={`translate(490, 1000) scale(${pop(f, fin)}) rotate(-3)`}>
          <path d="M-430,-100 L430,-100 L390,0 L430,100 L-430,100 L-390,0 Z" fill="#8B3FA1" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <text textAnchor="middle" dominantBaseline="central" fontFamily={bangers} fontSize={150} fill="#FFE45C" stroke={INK} strokeWidth={9} paintOrder="stroke" letterSpacing={10}>
            THE END
          </text>
        </g>
      )}
    </>
  );
};

export const ESCENAS_COMIC: Record<string, {comp: React.FC; min: number; fondo: string}> = {
  portada: {comp: Portada, min: 90, fondo: '#3EC6E0'},
  claudia: {comp: Claudia, min: 90, fondo: '#FF5DA2'},
  examen: {comp: Examen, min: 80, fondo: '#5AA9E6'},
  speaking: {comp: Speaking, min: 90, fondo: '#4FB06A'},
  shopping: {comp: Shopping, min: 100, fondo: '#FF5DA2'},
  sudor: {comp: Sudor, min: 100, fondo: '#FF9F43'},
  resultado: {comp: Resultado, min: 90, fondo: '#4FB06A'},
  mentora: {comp: Mentora, min: 80, fondo: '#FF9F43'},
  fin: {comp: Fin, min: 100, fondo: '#FF5DA2'},
};

/* ---------------- engine ---------------- */
const segundos = (texto: string) => 0.4 + texto.split(/\s+/).filter(Boolean).length * ESTILO.porPalabra + 0.8;
const linea = (h: Historia) => {
  let at = 0;
  return h.escenas.map((e, i) => {
    const def = ESCENAS_COMIC[e.escena];
    if (!def) throw new Error(`Escena desconocida en "${h.id}": ${e.escena}`);
    const voz = vozDe(h, i, e.texto);
    const secs = voz ? ESTILO.vozInicio / FPS + voz.dur / ESTILO.ritmoVoz + ESTILO.pausa : segundos(e.texto);
    const dur = Math.max(def.min, Math.ceil(secs * FPS));
    const s = {from: at, dur, voz, i, def, ...e};
    at += dur;
    return s;
  });
};
export const framesComic = (h: Historia) => linea(h).reduce((a, s) => a + s.dur, 0);

/** the yellow narration box at the top; each word pops in as it is said */
const Caja: React.FC<{texto: string; voz?: LineaVoz; n: number}> = ({texto, voz, n}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const words = texto.split(/\s+/).filter(Boolean);
  const entra = spring({frame: f, fps: FPS, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', top: 160, left: 50, right: 50, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          background: ESTILO.caja,
          border: `7px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          padding: '18px 30px',
          transform: `translateY(${(1 - entra) * -60}px) rotate(${n % 2 ? 0.8 : -0.8}deg)`,
          opacity: entra,
          fontFamily: comic,
          fontWeight: 700,
          fontSize: words.length > 14 ? 50 : 56,
          lineHeight: 1.15,
          color: INK,
          textAlign: 'left',
          textTransform: 'uppercase',
        }}
      >
        {words.map((w, i) => {
          const at = voz ? ESTILO.vozInicio / FPS + momentoPalabra(voz, i, words.length) / ESTILO.ritmoVoz : 0.3 + i * ESTILO.porPalabra;
          const k = interpolate(t, [at - 0.02, at + 0.1], [0, 1], clamp);
          return (
            <span key={i} style={{display: 'inline-block', opacity: 0.15 + 0.85 * k, transform: `scale(${0.85 + 0.15 * k})`, marginRight: 14}}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** the panel slams in: zoom, tilt and a white flash */
const Vineta: React.FC<{children: React.ReactNode; fondo: string; n: number}> = ({children, fondo, n}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f, fps: FPS, config: {damping: 11, stiffness: 170}});
  const rot = (n % 2 ? 1 : -1) * (1 - s) * 6;
  const flash = interpolate(f, [0, 6], [0.9, 0], clamp);
  return (
    <AbsoluteFill style={{background: ESTILO.papel}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <pattern id={`papel${n}`} width={16} height={16} patternUnits="userSpaceOnUse">
            <circle cx={8} cy={8} r={2.4} fill={fondo} opacity={0.35} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill={`url(#papel${n})`} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 50,
          top: 430,
          width: W,
          height: H,
          border: `9px solid ${INK}`,
          boxShadow: `14px 14px 0 ${INK}`,
          overflow: 'hidden',
          background: '#fff',
          transform: `scale(${1.25 - 0.25 * s}) rotate(${rot}deg)`,
          boxSizing: 'content-box',
        }}
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {children}
        </svg>
        <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
      </div>
    </AbsoluteFill>
  );
};

export const Comic: React.FC<{historia: Historia}> = ({historia: h}) => {
  const {durationInFrames} = useVideoConfig();
  const musica = h.musica !== false && getStaticFiles().some((s) => s.name === 'music.mp3');
  const v = tieneVoz(h) ? 0.12 : 0.3;
  return (
    <AbsoluteFill style={{background: ESTILO.papel}}>
      {linea(h).map((s) => {
        const Scene = s.def.comp;
        return (
          <Sequence key={s.i} from={s.from} durationInFrames={s.dur}>
            <Vineta fondo={s.def.fondo} n={s.i}>
              <Scene />
            </Vineta>
            {s.texto && <Caja texto={s.texto} voz={s.voz} n={s.i} />}
            {s.voz && (
              <Sequence from={ESTILO.vozInicio}>
                <Narracion id={h.id} i={s.i} ritmo={ESTILO.ritmoVoz} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {musica && <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 15, durationInFrames - 45, durationInFrames], [0, v, v, 0], clamp)} />}
    </AbsoluteFill>
  );
};
