/* Race-day scenes (Ironman Cartagena): the Macondo family in running clothes along the walls by the
   sea, closed streets, the Clock Tower and a hurried check-out. Same ingredients as Scenes.tsx. */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Cloud, Dog, Fly, LOOKS, P, Palm, Person, Sketch, hand, ln, type PersonLook} from '../story/kit';
import {Suitcase, Taxi} from '../story/Scenes';
import {outfit} from '../theme';
import {Mom, useCast} from './people';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const loop = (v: number, n: number) => ((v % n) + n) % n;

/* running outfits */
const RUN = {
  dad: {...LOOKS.dad, hat: false, shirt: P.coral, pants: P.purpleDark} as PersonLook,
  girl: {...LOOKS.girl, shirt: P.sea, pants: P.purple} as PersonLook,
  boy: {...LOOKS.boy, shirt: P.goldSoft, pants: P.seaDeep} as PersonLook,
};

/* race number pinned on the chest, drawn in the same local space as Person / Mom */
const Bib: React.FC<{n: string; y: number; w?: number}> = ({n, y, w = 70}) => (
  <g>
    <rect x={-w / 2} y={y} width={w} height={w * 0.72} rx={6} fill={P.white} stroke={P.ink} strokeWidth={4} />
    <text x={0} y={y + w * 0.56} textAnchor="middle" fontFamily={outfit} fontWeight={600} fontSize={w * 0.42} fill={P.ink}>{n}</text>
  </g>
);

/* a running Person with a bib. (x,y) = feet. run = phase in frames. */
const Runner: React.FC<{look: PersonLook; x: number; y: number; s?: number; run: number; n: string}> = ({look, x, y, s = 1, run, n}) => {
  const k = look.kid ? 0.66 : 1;
  const bob = run ? Math.abs(Math.sin(run * 0.35)) * 8 : 0;
  return (
    <g>
      <Person look={look} x={x} y={y} s={s} walk={run} smile="open" />
      <g transform={`translate(${x} ${y - bob}) scale(${s * k} ${s * k})`}>
        <Bib n={n} y={-262} />
      </g>
    </g>
  );
};

const RunMom: React.FC<{x: number; y: number; s?: number; run: number}> = ({x, y, s = 1, run}) => {
  const bob = run ? Math.abs(Math.sin(run * 0.35)) * 8 : 0;
  return (
    <g>
      <Mom x={x} y={y} s={s} walk={run} sport smile="open" />
      <g transform={`translate(${x} ${y - bob}) scale(${s} ${s})`}>
        <Bib n="46" y={-292} w={62} />
      </g>
    </g>
  );
};

/* the whole family running to the right; f = frame */
const FamilyRun: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const {dog} = useCast();
  const r = f * 1.7;
  return (
    <g>
      <Runner look={RUN.boy} x={x - 420 * s} y={y} s={s} run={r + 2} n="47" />
      <Runner look={RUN.girl} x={x - 300 * s} y={y} s={s} run={r + 9} n="48" />
      <RunMom x={x - 150 * s} y={y} s={0.93 * s} run={r + 5} />
      <Runner look={RUN.dad} x={x + 20 * s} y={y} s={0.95 * s} run={r} n="45" />
      {dog && <Dog x={x + 230 * s} y={y + 8} s={0.72 * s} walk={f * 1.4} />}
    </g>
  );
};

/* a stretch of the old city wall with a garita (sentry box) */
const Garita: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 0 L-44 -150 L44 -150 L44 0 Z" fill="#ecd7a4" {...ln} />
    <path d="M-56 -150 L56 -150 L56 -132 L-56 -132 Z" fill="#dcc08a" {...ln} strokeWidth={4} />
    <path d="M-50 -150 Q0 -250 50 -150 Z" fill="#ecd7a4" {...ln} />
    <circle cx={0} cy={-238} r={9} fill="#dcc08a" {...ln} strokeWidth={4} />
    <rect x={-11} y={-112} width={22} height={52} rx={11} fill={P.ink} opacity={0.75} />
  </g>
);

const Wall: React.FC<{top: number; bottom: number; shift?: number}> = ({top, bottom, shift = 0}) => (
  <g>
    <rect x={-20} y={top} width={1120} height={bottom - top} fill="#dcc08a" {...ln} />
    {new Array(Math.ceil((bottom - top) / 44)).fill(0).map((_, row) =>
      new Array(9).fill(0).map((__, c) => {
        const bx = loop(c * 140 + (row % 2) * 70 - shift, 1260) - 90;
        return <rect key={`${row}-${c}`} x={bx} y={top + 10 + row * 44} width={120} height={34} rx={6} fill="none" stroke="#b9975c" strokeWidth={3} />;
      }),
    )}
  </g>
);

/* ───────── carrera · the family runs along the walls by the sea ───────── */
export const S9Run: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${P.skyWarm} 0%, ${P.sky} 45%)`}}>
      <Sketch wash>
        <circle cx={830} cy={640} r={150} fill="#fbe08a" opacity={0.3} />
        <circle cx={830} cy={640} r={96} fill="#fbe08a" />
        <rect x={-50} y={930} width={1200} height={420} fill={P.sea} />
        <rect x={-50} y={930} width={1200} height={60} fill={P.seaDeep} opacity={0.45} />
      </Sketch>
      <Sketch>
        <Cloud x={loop(300 - f * 0.6, 1400) - 150} y={560} s={0.7} />
        <Cloud x={loop(900 - f * 0.4, 1400) - 150} y={760} s={0.45} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${loop(i * 260 - f * 2, 1300) - 100} ${1010 + (i % 3) * 70} q25 -12 50 0 t50 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} />
        ))}
        <g transform={`translate(${loop(820 - f * 0.8, 1400) - 150} ${1060 + Math.sin(f / 12) * 4})`}>
          <path d="M-36 0 L36 0 L26 18 L-26 18 Z" fill={P.white} {...ln} strokeWidth={3} />
          <path d="M0 -6 L0 -76 L34 -6 Z" fill={P.coral} {...ln} strokeWidth={3} />
        </g>
        {/* the old city wall and its garitas scroll past */}
        <Wall top={1340} bottom={1530} shift={f * 6} />
        {[0, 1].map((i) => <Garita key={i} x={loop(i * 640 + 200 - f * 6, 1280) - 100} y={1342} s={0.95} />)}
        {[0, 1, 2].map((i) => <Palm key={i} x={loop(i * 480 + 80 - f * 9, 1440) - 180} y={1560} s={0.85} phase={i * 13} />)}
        {/* promenade */}
        <rect x={-20} y={1530} width={1120} height={430} fill="#ead9b6" {...ln} />
        {new Array(8).fill(0).map((_, i) => (
          <line key={i} x1={loop(i * 170 - f * 14, 1360) - 140} y1={1600} x2={loop(i * 170 - f * 14, 1360) - 200} y2={1920} stroke="#cdb487" strokeWidth={4} />
        ))}
        <FamilyRun x={690} y={1830} s={0.95} f={f} />
        <Fly x={940 + Math.sin(f / 9) * 30} y={1180 + Math.cos(f / 7) * 30} s={0.9} rot={10} />
        <Fly x={140 + Math.sin(f / 8) * 30} y={1250 + Math.cos(f / 6) * 30} s={0.7} rot={-14} phase={20} />
      </Sketch>
    </AbsoluteFill>
  );
};

/* striped road barrier with a sign */
const Barrier: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y})`}>
    {[30, w - 30].map((lx) => (
      <g key={lx}>
        <path d={`M${lx - 40} 0 L${lx} -170 L${lx + 40} 0`} stroke={P.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M${lx - 40} 0 L${lx} -170 L${lx + 40} 0`} stroke="#f3efe6" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <defs>
      <pattern id="stripes" width={70} height={70} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width={70} height={70} fill={P.white} />
        <rect width={35} height={70} fill="#e85d3b" />
      </pattern>
    </defs>
    <rect x={0} y={-160} width={w} height={60} rx={10} fill="url(#stripes)" {...ln} />
    <rect x={w / 2 - 230} y={-270} width={460} height={90} rx={14} fill="#e85d3b" {...ln} />
    <line x1={w / 2} y1={-180} x2={w / 2} y2={-160} stroke={P.ink} strokeWidth={8} />
    <text x={w / 2} y={-207} textAnchor="middle" fontFamily={outfit} fontWeight={600} fontSize={52} fill={P.white} letterSpacing={2}>VÍA CERRADA</text>
  </g>
);

const Cone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 0 L50 0 L40 -14 L-40 -14 Z" fill="#e85d3b" {...ln} strokeWidth={4} />
    <path d="M-34 -14 L-8 -130 L8 -130 L34 -14 Z" fill="#f07a3a" {...ln} strokeWidth={4} />
    <path d="M-24 -56 L24 -56 L19 -80 L-19 -80 Z" fill={P.white} />
  </g>
);

/* ───────── cerradas · barrier in front of the walls, runners pass, a taxi waits ───────── */
export const S10Closed: React.FC = () => {
  const f = useCurrentFrame();
  const runX = interpolate(f, [0, 200], [-200, 1500], clamp);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${P.sky}, #e3f1ee 50%, ${P.skyWarm})`}}>
      <Sketch>
        <Cloud x={260 + f * 0.3} y={580} s={0.7} />
        <Cloud x={760 + f * 0.2} y={760} s={0.45} />
        <Wall top={1000} bottom={1430} />
        <Garita x={540} y={1002} s={1.2} />
        <Palm x={130} y={1440} s={0.9} phase={3} />
        <Palm x={960} y={1440} s={0.8} phase={17} />
        {/* road */}
        <rect x={-20} y={1430} width={1120} height={530} fill="#8c8a93" {...ln} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 250 - 40} y={1600} width={150} height={14} rx={6} fill="#fff" opacity={0.85} />)}
        {/* the runners go by behind the barrier */}
        <FamilyRun x={runX} y={1530} s={0.55} f={f} />
        {[0, 1].map((i) => (
          <Runner key={i} look={i ? {...LOOKS.boy, kid: false, shirt: P.gold, pants: P.ink} : {...LOOKS.girl, kid: false, shirt: P.purple, pants: P.seaDeep}} x={runX - 700 - i * 160} y={1530} s={0.5} run={f * 1.7 + i * 4} n={i ? '112' : '230'} />
        ))}
        <Barrier x={150} y={1830} w={780} />
        <Cone x={80} y={1860} s={0.9} />
        <Cone x={1000} y={1860} s={0.9} />
        {/* a taxi waits, puzzled */}
        <Taxi x={-40} y={1800} spin={0} />
        <g transform={`translate(110 ${1590 + Math.sin(f / 6) * 6})`}>
          <ellipse cx={0} cy={0} rx={52} ry={44} fill={P.white} {...ln} strokeWidth={4} />
          <text x={0} y={22} textAnchor="middle" fontFamily={hand} fontWeight={700} fontSize={70} fill={P.purpleDeep}>?</text>
        </g>
      </Sketch>
    </AbsoluteFill>
  );
};

/* ───────── reloj · the Clock Tower; hands run until 4 in the afternoon ───────── */
export const S11Clock: React.FC = () => {
  const f = useCurrentFrame();
  const hour = interpolate(f, [16, 150], [270, 480], clamp); // from 9 o'clock to 4 o'clock
  const minute = (hour - 270) * 12;
  const runX = interpolate(f, [30, 210], [-250, 1450], clamp);
  const stone = '#f0dfae';
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${P.skyWarm}, ${P.sky} 60%)`}}>
      <Sketch>
        <Cloud x={220 + f * 0.3} y={600} s={0.6} />
        <Cloud x={860 + f * 0.2} y={700} s={0.4} />
        {/* belfry and spire */}
        <path d="M540 470 L585 610 L495 610 Z" fill="#d9c08a" {...ln} />
        <rect x={470} y={610} width={140} height={160} fill={stone} {...ln} />
        <path d="M510 770 L510 680 Q540 640 570 680 L570 770 Z" fill={P.ink} opacity={0.75} />
        <rect x={455} y={760} width={170} height={22} fill="#d9c08a" {...ln} strokeWidth={4} />
        {/* clock tower */}
        <rect x={420} y={780} width={240} height={420} fill={stone} {...ln} />
        <circle cx={540} cy={930} r={92} fill={P.white} {...ln} />
        {new Array(12).fill(0).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={540 + Math.sin(a) * 74} y1={930 - Math.cos(a) * 74} x2={540 + Math.sin(a) * 84} y2={930 - Math.cos(a) * 84} stroke={P.ink} strokeWidth={i % 3 ? 3 : 6} />;
        })}
        <line x1={540} y1={930} x2={540 + Math.sin((minute * Math.PI) / 180) * 70} y2={930 - Math.cos((minute * Math.PI) / 180) * 70} stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
        <line x1={540} y1={930} x2={540 + Math.sin((hour * Math.PI) / 180) * 46} y2={930 - Math.cos((hour * Math.PI) / 180) * 46} stroke={P.purpleDeep} strokeWidth={10} strokeLinecap="round" />
        <circle cx={540} cy={930} r={8} fill={P.ink} />
        <rect x={470} y={1060} width={140} height={34} rx={6} fill="#d9c08a" {...ln} strokeWidth={4} />
        {/* the gate: wall with three arches */}
        <rect x={110} y={1190} width={860} height={460} fill={stone} {...ln} />
        {new Array(9).fill(0).map((_, i) => <rect key={i} x={120 + i * 96} y={1160} width={56} height={34} fill={stone} {...ln} strokeWidth={4} />)}
        <path d="M430 1650 L430 1420 Q540 1300 650 1420 L650 1650 Z" fill={P.ink} opacity={0.8} />
        <path d="M210 1650 L210 1500 Q270 1430 330 1500 L330 1650 Z" fill={P.ink} opacity={0.8} />
        <path d="M750 1650 L750 1500 Q810 1430 870 1500 L870 1650 Z" fill={P.ink} opacity={0.8} />
        {/* street */}
        <rect x={-20} y={1650} width={1120} height={310} fill="#c9b18a" {...ln} />
        {new Array(12).fill(0).map((_, i) => <ellipse key={i} cx={40 + i * 95} cy={1720 + (i % 2) * 90} rx={34} ry={14} fill="none" stroke="#a8916b" strokeWidth={3} />)}
        <FamilyRun x={runX} y={1880} s={0.62} f={f} />
        {f > 140 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const t = (f - 140 - i * 4) / 60;
            if (t < 0) return null;
            return <Fly key={i} x={540 + Math.cos(i) * t * 300} y={930 - t * 260 + Math.sin(f / 6 + i) * 20} s={0.7} phase={i * 9} rot={i * 30} />;
          })}
      </Sketch>
    </AbsoluteFill>
  );
};

/* ───────── maletas · check-in / check-out: Mom checks the clock and the family heads out ───────── */
export const S12Bags: React.FC = () => {
  const f = useCurrentFrame();
  const {kids, dog} = useCast();
  const spin = interpolate(f, [0, 60], [0, 720], clamp);
  const go = f > 50;
  const walkT = interpolate(f, [50, 200], [0, 1], clamp);
  const bx = interpolate(walkT, [0, 1], [560, 1250]);
  const wp = go ? f : 0;
  return (
    <AbsoluteFill style={{background: '#f3e6cf'}}>
      <Sketch>
        {/* window with sky and a palm */}
        <rect x={600} y={560} width={360} height={420} fill={P.sky} {...ln} />
        <Cloud x={760 + f * 0.2} y={680} s={0.35} />
        <g transform="translate(0 0)"><Palm x={880} y={990} s={0.55} phase={5} /></g>
        <line x1={780} y1={560} x2={780} y2={980} stroke={P.ink} strokeWidth={6} />
        <rect x={600} y={560} width={360} height={420} fill="none" stroke={P.ink} strokeWidth={9} />
        {/* big wall clock */}
        <circle cx={280} cy={800} r={160} fill={P.white} stroke={P.ink} strokeWidth={9} />
        <circle cx={280} cy={800} r={140} fill="none" stroke={P.gold} strokeWidth={6} />
        {new Array(12).fill(0).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={280 + Math.sin(a) * 112} y1={800 - Math.cos(a) * 112} x2={280 + Math.sin(a) * 128} y2={800 - Math.cos(a) * 128} stroke={P.ink} strokeWidth={i % 3 ? 4 : 8} />;
        })}
        <line x1={280} y1={800} x2={280 + Math.sin((spin * Math.PI) / 180) * 104} y2={800 - Math.cos((spin * Math.PI) / 180) * 104} stroke={P.ink} strokeWidth={7} strokeLinecap="round" />
        <line x1={280} y1={800} x2={280 + Math.sin(((spin / 12 + 60) * Math.PI) / 180) * 66} y2={800 - Math.cos(((spin / 12 + 60) * Math.PI) / 180) * 66} stroke={P.purpleDeep} strokeWidth={11} strokeLinecap="round" />
        <circle cx={280} cy={800} r={10} fill={P.ink} />
        {f < 60 && [0, 1, 2].map((i) => <path key={i} d={`M${120 - i * 18} ${640 - i * 22} l-30 -20`} stroke={P.ink} strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
        {/* floor */}
        <rect x={-20} y={1560} width={1120} height={400} fill="#c9a77a" {...ln} />
        <ellipse cx={540} cy={1800} rx={420} ry={80} fill={P.purpleDeep} opacity={0.8} />
        {/* the family with suitcases, heading out to the right */}
        <Suitcase x={bx + 80} y={1840} color={P.coral} />
        <Person look={LOOKS.dad} x={bx} y={1840} s={0.92} walk={wp} />
        <Mom x={bx - 190} y={1836} s={0.9} walk={wp && wp + 5} face={go ? 1 : -1} reach={!go} hat smile={go ? 'open' : 'soft'} />
        <Suitcase x={bx - 80} y={1840} color={P.purple} s={0.8} />
        {kids.map((k, i) => (
          <Person key={i} look={k.look} x={bx - 310 - i * 95} y={1840} s={0.92 * k.s} walk={wp && wp + 3 + i * 6} smile="open" />
        ))}
        {dog && <Dog x={bx + 230} y={1850} s={0.7} walk={go ? f * 1.2 : 0} />}
      </Sketch>
    </AbsoluteFill>
  );
};


/* a swimmer: cap, face and one arm stroking; (x,y) = water line */
const Swimmer: React.FC<{x: number; y: number; s?: number; cap: string; f: number; phase?: number}> = ({x, y, s = 1, cap, f, phase = 0}) => {
  const a = ((f + phase) * 9) % 360;
  const up = Math.sin((a * Math.PI) / 180);
  return (
    <g transform={`translate(${x} ${y + Math.sin((f + phase) / 6) * 4}) scale(${s})`}>
      {up > 0 && (
        <path d={`M-10 -6 Q${-30 + up * 40} ${-50 - up * 30} ${20 + up * 30} ${-20 - up * 10}`} stroke={P.ink} strokeWidth={22} fill="none" strokeLinecap="round" />
      )}
      {up > 0 && (
        <path d={`M-10 -6 Q${-30 + up * 40} ${-50 - up * 30} ${20 + up * 30} ${-20 - up * 10}`} stroke="#d9a47c" strokeWidth={14} fill="none" strokeLinecap="round" />
      )}
      <circle cx={0} cy={-16} r={30} fill="#d9a47c" {...ln} strokeWidth={4} />
      <path d="M-30 -18 Q-30 -50 0 -50 Q30 -50 30 -18 Z" fill={cap} {...ln} strokeWidth={4} />
      <ellipse cx={12} cy={-20} rx={9} ry={6} fill="#bfe3ec" stroke={P.ink} strokeWidth={3} />
      <path d="M-50 4 q16 -10 32 0 t32 0 t32 0" stroke="#fff" strokeWidth={4} fill="none" opacity={0.85} />
    </g>
  );
};

/* ───────── bahia · sunrise over the bay: the race starts swimming; the family cheers from the dock ───────── */
export const S13Bay: React.FC = () => {
  const f = useCurrentFrame();
  const {kids, dog} = useCast();
  const sunY = interpolate(f, [0, 180], [980, 860], clamp);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #f4b28c 0%, #f9d9b8 40%, #fbe7c6 62%)'}}>
      <Sketch wash>
        <circle cx={700} cy={sunY} r={170} fill="#fbe08a" opacity={0.35} />
        <circle cx={700} cy={sunY} r={104} fill="#fbd36a" />
        {/* far city: wall and the Clock Tower in silhouette */}
        <path d="M-20 1000 L-20 930 L300 930 L300 900 L360 900 L360 930 L1100 930 L1100 1000 Z" fill="#b98a8a" opacity={0.8} />
        <path d="M150 930 L150 820 L170 790 L190 820 L190 930 Z" fill="#b98a8a" opacity={0.85} />
        <rect x={-50} y={990} width={1200} height={980} fill={P.sea} />
        <rect x={-50} y={990} width={1200} height={70} fill="#f6c9a0" opacity={0.45} />
      </Sketch>
      <Sketch>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={640 + i * 10} y1={1010 + i * 26} x2={760 - i * 10} y2={1010 + i * 26} stroke="#fff6c4" strokeWidth={7} strokeLinecap="round" opacity={0.75 - i * 0.12} />
        ))}
        {/* buoys */}
        {[[260, 1110], [880, 1160]].map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx} ${by + Math.sin(f / 10 + i) * 6})`}>
            <path d="M-34 0 Q-34 -70 0 -70 Q34 -70 34 0 Z" fill="#f07a3a" {...ln} />
            <rect x={-34} y={-30} width={68} height={12} fill={P.white} />
          </g>
        ))}
        {/* swimmers crossing the bay */}
        {[
          [1090, 0.75, P.gold, 0], [1150, 0.85, P.coral, 14], [1210, 0.95, P.purple, 7], [1130, 0.8, P.leaf, 21], [1070, 0.7, P.white, 30],
        ].map(([y, s, cap, ph], i) => (
          <Swimmer key={i} x={loop(i * 230 + f * (2.2 + i * 0.3), 1400) - 150} y={y as number} s={s as number} cap={cap as string} f={f} phase={ph as number} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${loop(i * 300 - f * 1.5, 1300) - 100} ${1440 + (i % 2) * 60} q25 -12 50 0 t50 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />
        ))}
        {/* the dock, with the family cheering */}
        <rect x={-20} y={1560} width={1120} height={60} fill="#b5835a" {...ln} />
        {[60, 300, 540, 780, 1020].map((px) => <rect key={px} x={px - 16} y={1620} width={32} height={340} fill="#8c6242" {...ln} strokeWidth={4} />)}
        <Person look={RUN.dad} x={330} y={1580} s={0.72} wave />
        <g transform="translate(330 1580) scale(0.72)"><Bib n="45" y={-262} /></g>
        <Mom x={470} y={1576} s={0.68} sport armsUp smile="open" />
        <g transform="translate(470 1576) scale(0.68)"><Bib n="46" y={-292} w={62} /></g>
        {kids.map((k, i) => (
          <g key={i}>
            <Person look={i ? RUN.boy : RUN.girl} x={600 + i * 95} y={1580} s={0.72 * k.s} armsUp={i % 2 === 0} wave={i % 2 === 1} smile="open" jump={Math.abs(Math.sin(f / 5 + i)) * 18} />
          </g>
        ))}
        {dog && <Dog x={850} y={1585} s={0.55} face={-1} />}
      </Sketch>
    </AbsoluteFill>
  );
};
