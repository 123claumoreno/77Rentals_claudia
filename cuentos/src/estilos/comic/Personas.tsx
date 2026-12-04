/* The comic cast, drawn as SVG. Claudia: golden curly hair, elegant purple blazer, wide-leg
   trousers (never a skirt), gold earrings. Her mentor: dark bob, glasses, teal cardigan.
   Drawn in a 400 x 1000 box; place with x, y (top-left) and s (scale). */
import React from 'react';
import {useCurrentFrame} from 'remotion';

export type Gesto = 'sonrisa' | 'nervios' | 'susto' | 'risa' | 'pena' | 'picara';

const INK = '#22161C';
const SKIN = '#F2C7A0';
const SKIN_SHADE = '#DFA77E';

type Props = {
  x: number;
  y: number;
  s?: number;
  quien?: 'claudia' | 'mentora';
  /** a different teacher (overrides quien) */
  look?: Look;
  gesto?: Gesto;
  /** arm angles in degrees: 0 = hanging down, 160 = raised */
  brazoIzq?: number;
  brazoDer?: number;
  audifonos?: boolean;
  /** frame offset so two people don't blink together */
  fase?: number;
  /** gentle up-down bounce (laughing, cheering) */
  rebote?: number;
  flip?: boolean;
};

const Rizos: React.FC = () => {
  // back mass of curls, down to the shoulders
  const back: [number, number, number][] = [
    [200, 92, 70], [130, 120, 58], [270, 120, 58], [98, 175, 52], [302, 175, 52], [88, 235, 50], [312, 235, 50],
    [92, 295, 46], [308, 295, 46], [110, 345, 40], [290, 345, 40], [150, 80, 52], [250, 80, 52], [76, 270, 36], [324, 270, 36],
  ];
  return (
    <>
      <g>
        {back.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#E2AE36" stroke={INK} strokeWidth={6} />
        ))}
        {back.map(([cx, cy, r], i) => (
          <circle key={`b${i}`} cx={cx} cy={cy} r={r - 5} fill="#E2AE36" />
        ))}
        {back.map(([cx, cy, r], i) => (
          <path key={`c${i}`} d={`M${cx - r * 0.5},${cy} a${r * 0.45},${r * 0.45} 0 1 1 ${r * 0.5},${r * 0.4}`} fill="none" stroke="#B9831E" strokeWidth={5} strokeLinecap="round" />
        ))}
      </g>
    </>
  );
};

/** another teacher's look: hair, clothes, skin */
export type Look = {pelo: string; peinado: 'bob' | 'corto' | 'cola'; saco: string; solapa: string; pantalon: string; piel: string; gafas?: boolean};
const MENTORA: Look = {pelo: '#3B2A20', peinado: 'bob', saco: '#2A9D8F', solapa: '#1F7A6E', pantalon: '#6B6B7B', piel: SKIN, gafas: true};

const Bob: React.FC<{front?: boolean; color?: string}> = ({front, color = '#3B2A20'}) =>
  front ? (
    <path d="M108,175 Q120,92 200,88 Q282,92 294,175 Q250,130 200,150 Q150,128 108,175 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  ) : (
    <path d="M92,200 Q88,82 200,76 Q312,82 308,200 L314,300 Q262,312 250,280 L150,280 Q138,312 86,300 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  );

const PeloAtras: React.FC<{look: Look}> = ({look}) =>
  look.peinado === 'bob' ? (
    <Bob color={look.pelo} />
  ) : look.peinado === 'cola' ? (
    <>
      <ellipse cx={300} cy={150} rx={44} ry={70} fill={look.pelo} stroke={INK} strokeWidth={6} transform="rotate(25, 300, 150)" />
      <path d="M100,200 Q96,84 200,78 Q304,84 300,200 Z" fill={look.pelo} stroke={INK} strokeWidth={6} />
    </>
  ) : null;

const PeloDelante: React.FC<{look: Look}> = ({look}) =>
  look.peinado === 'corto' ? (
    <path d="M104,196 Q96,84 200,80 Q304,84 296,196 Q286,128 200,126 Q114,128 104,196 Z" fill={look.pelo} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  ) : look.peinado === 'cola' ? (
    <path d="M106,180 Q112,90 200,86 Q288,90 294,180 Q262,120 160,138 Q126,146 106,180 Z" fill={look.pelo} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  ) : (
    <Bob front color={look.pelo} />
  );

const Ojos: React.FC<{gesto: Gesto; parpadeo: boolean; pestanas: boolean}> = ({gesto, parpadeo, pestanas}) => {
  const eyes = [165, 235];
  if (gesto === 'risa' || gesto === 'picara')
    return (
      <>
        {eyes.map((x) => (
          <path key={x} d={gesto === 'risa' ? `M${x - 18},${214} Q${x},${190} ${x + 18},${214}` : `M${x - 18},${208} Q${x},${220} ${x + 18},${208}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        ))}
      </>
    );
  if (parpadeo && gesto !== 'susto')
    return (
      <>
        {eyes.map((x) => (
          <path key={x} d={`M${x - 17},210 Q${x},218 ${x + 17},210`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ))}
      </>
    );
  const big = gesto === 'susto';
  return (
    <>
      {eyes.map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={208} rx={big ? 24 : 17} ry={big ? 26 : 21} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={x + (gesto === 'nervios' ? (i ? -4 : 4) : 0)} cy={big ? 208 : 211} r={big ? 6 : 12} fill={INK} />
          {!big && <circle cx={x + 4} cy={205} r={4} fill="#fff" />}
          {pestanas && (
            <path d={i ? `M${x + 14},${194} l10,-8 M${x + 6},${189} l6,-10` : `M${x - 14},${194} l-10,-8 M${x - 6},${189} l-6,-10`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
          )}
        </g>
      ))}
    </>
  );
};

const Boca: React.FC<{gesto: Gesto; labial: string; f: number}> = ({gesto, labial, f}) => {
  switch (gesto) {
    case 'risa':
      return (
        <g>
          <path d="M160,252 Q200,320 240,252 Z" fill="#7A1F2B" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M168,256 L232,256 L228,266 L172,266 Z" fill="#fff" />
          <ellipse cx={200} cy={290} rx={16} ry={9} fill="#E0607A" />
        </g>
      );
    case 'susto':
      return <ellipse cx={200} cy={270} rx={15} ry={20 + Math.sin(f / 3) * 2} fill="#7A1F2B" stroke={INK} strokeWidth={5} />;
    case 'nervios':
      return <path d="M170,268 q8,-8 15,0 t15,0 t15,0 t15,0" fill="none" stroke={labial} strokeWidth={6} strokeLinecap="round" />;
    case 'pena':
      return <path d="M182,266 Q200,276 218,266" fill="none" stroke={labial} strokeWidth={6} strokeLinecap="round" />;
    case 'picara':
      return <path d="M172,262 Q205,280 232,254" fill="none" stroke={labial} strokeWidth={7} strokeLinecap="round" />;
    default:
      return (
        <g>
          <path d="M168,256 Q200,292 232,256 Q200,268 168,256 Z" fill="#7A1F2B" stroke={labial} strokeWidth={5} strokeLinejoin="round" />
          <path d="M176,259 Q200,266 224,259 L222,264 Q200,270 178,264 Z" fill="#fff" />
        </g>
      );
  }
};

const Brazo: React.FC<{px: number; ang: number; color: string; manga?: string; piel?: string}> = ({px, ang, color, manga, piel = SKIN}) => (
  <g transform={`rotate(${ang}, ${px}, 352)`}>
    <rect x={px - 22} y={340} width={44} height={205} rx={22} fill={color} stroke={INK} strokeWidth={6} />
    {manga && <rect x={px - 22} y={505} width={44} height={20} fill={manga} stroke={INK} strokeWidth={4} />}
    <circle cx={px} cy={560} r={22} fill={piel} stroke={INK} strokeWidth={6} />
  </g>
);

export const Persona: React.FC<Props> = ({x, y, s = 1, quien = 'claudia', gesto = 'sonrisa', brazoIzq = 8, brazoDer = 8, audifonos, fase = 0, rebote = 0, flip, look}) => {
  const f = useCurrentFrame() + fase;
  const parpadeo = f % 84 > 78;
  const bob = rebote ? -Math.abs(Math.sin(f / 4)) * rebote : Math.sin(f / 14) * 3;
  const c = !look && quien === 'claudia';
  const lk = look ?? MENTORA;
  const saco = c ? '#5E2370' : lk.saco;
  const solapa = c ? '#45174F' : lk.solapa;
  const pantalon = c ? '#1E1A2B' : lk.pantalon;
  const piel = c ? SKIN : lk.piel;
  const labial = c ? '#C9375A' : '#A6445A';
  return (
    <g transform={`translate(${x + (flip ? 400 * s : 0)}, ${y + bob}) scale(${flip ? -s : s}, ${s})`}>
      {/* legs: wide-leg trousers and pointed heels */}
      <path d="M140,590 L200,590 L197,930 L112,930 Z" fill={pantalon} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M200,590 L260,590 L288,930 L203,930 Z" fill={pantalon} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M160,610 L150,920 M240,610 L252,920" stroke="#3A3350" strokeWidth={3} />
      <path d="M108,930 L196,930 L190,952 L96,956 Z" fill={c ? '#CBA54D' : '#3B2A20'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M204,930 L292,930 L304,956 L210,952 Z" fill={c ? '#CBA54D' : '#3B2A20'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* hair behind */}
      {c ? <Rizos /> : <PeloAtras look={lk} />}
      {/* arms behind the body */}
      <Brazo px={128} ang={brazoIzq} color={saco} piel={piel} />
      <Brazo px={272} ang={-brazoDer} color={saco} piel={piel} />
      {/* neck and torso */}
      <rect x={180} y={285} width={40} height={60} fill={SKIN_SHADE} stroke={INK} strokeWidth={5} />
      <path d="M112,352 Q118,332 160,330 L240,330 Q282,332 288,352 L268,600 L132,600 Z" fill={saco} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M168,331 L200,440 L232,331 Z" fill="#FFFDF8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M160,331 L200,450 L176,470 L148,360 Z M240,331 L200,450 L224,470 L252,360 Z" fill={solapa} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {c && <path d="M178,340 Q200,372 222,340" fill="none" stroke="#CBA54D" strokeWidth={4} />}
      {c && <circle cx={200} cy={372} r={6} fill="#CBA54D" stroke={INK} strokeWidth={2} />}
      <rect x={132} y={578} width={136} height={22} fill={INK} />
      <rect x={188} y={576} width={24} height={26} rx={4} fill="#CBA54D" stroke={INK} strokeWidth={3} />
      <circle cx={200} cy={500} r={7} fill={c ? '#CBA54D' : '#fff'} stroke={INK} strokeWidth={2} />
      {/* head */}
      <ellipse cx={200} cy={200} rx={96} ry={104} fill={piel} stroke={INK} strokeWidth={6} />
      {c ? (
        <>
          <circle cx={106} cy={232} r={10} fill="#E8C35A" stroke={INK} strokeWidth={3} />
          <circle cx={294} cy={232} r={10} fill="#E8C35A" stroke={INK} strokeWidth={3} />
          <circle cx={106} cy={256} r={13} fill="none" stroke="#CBA54D" strokeWidth={5} />
          <circle cx={294} cy={256} r={13} fill="none" stroke="#CBA54D" strokeWidth={5} />
        </>
      ) : null}
      <ellipse cx={148} cy={248} rx={gesto === 'pena' ? 26 : 18} ry={gesto === 'pena' ? 14 : 10} fill="#F07A8C" opacity={gesto === 'pena' ? 0.85 : 0.45} />
      <ellipse cx={252} cy={248} rx={gesto === 'pena' ? 26 : 18} ry={gesto === 'pena' ? 14 : 10} fill="#F07A8C" opacity={gesto === 'pena' ? 0.85 : 0.45} />
      {gesto === 'pena' && <path d="M132,244 l10,-10 M146,246 l10,-10 M160,248 l10,-10 M236,244 l10,-10 M250,246 l10,-10 M264,248 l10,-10" stroke="#C2405A" strokeWidth={3} strokeLinecap="round" />}
      <Ojos gesto={gesto} parpadeo={parpadeo} pestanas={c} />
      {/* brows */}
      {gesto === 'nervios' || gesto === 'pena' ? (
        <path d="M145,178 L182,170 M218,170 L255,178" stroke={INK} strokeWidth={6} strokeLinecap="round" transform="rotate(0)" />
      ) : gesto === 'picara' ? (
        <path d="M145,176 Q165,168 184,178 M218,166 Q238,152 258,164" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <path d={`M145,${gesto === 'susto' ? 168 : 178} Q165,${gesto === 'susto' ? 156 : 168} 184,${gesto === 'susto' ? 168 : 178} M216,${gesto === 'susto' ? 168 : 178} Q235,${gesto === 'susto' ? 156 : 168} 255,${gesto === 'susto' ? 168 : 178}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      )}
      <path d="M198,226 Q206,240 194,244" fill="none" stroke={SKIN_SHADE} strokeWidth={5} strokeLinecap="round" />
      <Boca gesto={gesto} labial={labial} f={f} />
      {gesto === 'risa' && (
        <>
          <path d={`M138,${222 + (f % 20)} q-6,12 0,16 q6,-4 0,-16 Z`} fill="#7FD3F0" stroke={INK} strokeWidth={2} />
          <path d={`M262,${222 + ((f + 10) % 20)} q-6,12 0,16 q6,-4 0,-16 Z`} fill="#7FD3F0" stroke={INK} strokeWidth={2} />
        </>
      )}
      {gesto === 'nervios' && (
        <path d={`M300,${150 + (f % 24) * 1.5} q-10,20 0,28 q10,-8 0,-28 Z`} fill="#7FD3F0" stroke={INK} strokeWidth={3} />
      )}
      {/* hair in front */}
      {c ? (
        <g>
          {(
            [
              [130, 128, 30], [165, 108, 32], [200, 102, 32], [237, 108, 32], [272, 128, 30], [112, 160, 24], [290, 160, 24],
            ] as [number, number, number][]
          ).map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="#EDBE48" stroke={INK} strokeWidth={5} />
              <path d={`M${cx - r * 0.45},${cy + 2} a${r * 0.4},${r * 0.4} 0 1 1 ${r * 0.5},${r * 0.35}`} fill="none" stroke="#B9831E" strokeWidth={4} strokeLinecap="round" />
              <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.18} fill="#FBE29A" />
            </g>
          ))}
        </g>
      ) : (
        <>
          <PeloDelante look={lk} />
          {lk.gafas && (
            <g fill="none" stroke={INK} strokeWidth={5}>
              <circle cx={165} cy={208} r={30} />
              <circle cx={235} cy={208} r={30} />
              <path d="M195,206 L205,206 M135,204 L104,196 M265,204 L296,196" />
            </g>
          )}
        </>
      )}
      {audifonos && (
        <g>
          <path d="M92,215 Q92,60 200,58 Q308,60 308,215" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d="M92,215 Q92,60 200,58 Q308,60 308,215" fill="none" stroke="#FF5DA2" strokeWidth={8} strokeLinecap="round" />
          <rect x={66} y={190} width={44} height={74} rx={18} fill="#FF5DA2" stroke={INK} strokeWidth={6} />
          <rect x={290} y={190} width={44} height={74} rx={18} fill="#FF5DA2" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
