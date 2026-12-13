/* ESTILO CÓMIC: scenes for "Un regalo para papá y mamá" (Faisuly takes her parents from the
   coffee region to see the sea in Cartagena for the first time). Same page layout as escenas.tsx:
   panels between y 420 and 1330, caption box below. */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Celular, ClaudiaCara, INK, Maleta, Persona, ln} from './personajes';
import {Corazon, Estrella, F, Globo, K, Nube, Panel, Rayos, Sfx, clamp, pop, puntos, tramo} from './kit';

/* ---------- little drawings used by several pages ---------- */

/* green mountains of the coffee region with rows of coffee */
const Montanas: React.FC<{w: number; base: number; alto?: number}> = ({w, base, alto = 1}) => (
  <g>
    <path
      d={`M 0 ${base - 210 * alto} Q ${w * 0.18} ${base - 380 * alto} ${w * 0.4} ${base - 240 * alto} Q ${w * 0.6} ${base - 400 * alto} ${w * 0.8} ${base - 260 * alto} Q ${w * 0.92} ${base - 320 * alto} ${w} ${base - 270 * alto} L ${w} ${base} L 0 ${base} Z`}
      fill="#8FCF86"
      stroke={INK}
      strokeWidth={6}
    />
    <path
      d={`M 0 ${base - 110 * alto} Q ${w * 0.3} ${base - 250 * alto} ${w * 0.56} ${base - 130 * alto} Q ${w * 0.8} ${base - 230 * alto} ${w} ${base - 140 * alto} L ${w} ${base} L 0 ${base} Z`}
      fill="#4FA862"
      stroke={INK}
      strokeWidth={6}
    />
    {[0, 1, 2].map((k) => (
      <path
        key={k}
        d={`M ${-20} ${base - (70 - k * 26) * alto} Q ${w * 0.3} ${base - (190 - k * 50) * alto} ${w * 0.56} ${base - (80 - k * 26) * alto} Q ${w * 0.8} ${base - (170 - k * 45) * alto} ${w + 20} ${base - (90 - k * 28) * alto}`}
        fill="none"
        stroke="#2C7A45"
        strokeWidth={12}
        strokeDasharray="16 18"
        strokeLinecap="round"
      />
    ))}
  </g>
);

/* wax palm, the tall thin palm of the coffee region */
const PalmaCera: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -7 0 L -4 -300 L 4 -300 L 7 0 Z" fill="#E8E2D6" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 -300) rotate(${Math.sin(f / 16) * 5})`}>
        {[-150, -115, -80, -45, -10, 25].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 40 -16 80 8 Q 40 -2 0 0 Z" fill="#3E9B5A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        ))}
      </g>
    </g>
  );
};

/* colourful farmhouse: white walls, tile roof, bright doors and balcony */
const Casita: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-150} width={240} height={150} fill="white" {...ln} />
    <path d="M -145 -145 L 0 -235 L 145 -145 Z" fill="#C8553D" {...ln} />
    <rect x={-25} y={-90} width={50} height={90} fill="#E63946" {...ln} strokeWidth={5} />
    <rect x={-100} y={-115} width={48} height={48} fill="#3FB8AF" {...ln} strokeWidth={5} />
    <rect x={52} y={-115} width={48} height={48} fill="#F4C542" {...ln} strokeWidth={5} />
    <path d="M -110 -60 L 110 -60" stroke="#5B2C91" strokeWidth={8} />
    {[-90, -60, 60, 90].map((bx) => <path key={bx} d={`M ${bx} -60 L ${bx} -20`} stroke="#5B2C91" strokeWidth={6} />)}
    <circle cx={-80} cy={-10} r={14} fill="#FF5E8E" stroke={INK} strokeWidth={3} />
    <circle cx={86} cy={-10} r={14} fill="#B04FD8" stroke={INK} strokeWidth={3} />
  </g>
);

/* coffee bush with red cherries */
const Cafeto: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -60, 56], [0, -100, 64], [60, -60, 56], [-30, -150, 46], [34, -150, 46], [0, -40, 60]].map(([cx, cy, r], k) => (
      <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? '#3E9B5A' : '#2F8A4C'} {...ln} />
    ))}
    {[[-60, -70], [-20, -120], [30, -90], [70, -50], [10, -170], [-50, -140], [40, -30], [-80, -30]].map(([cx, cy], k) => (
      <g key={k}>
        <circle cx={cx} cy={cy} r={11} fill="#E63946" stroke={INK} strokeWidth={3} />
        <circle cx={cx + 14} cy={cy + 6} r={10} fill="#C1121F" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/* basket for picking coffee, hanging from a hand */
const Canasto: React.FC = () => (
  <g transform="translate(0 -6)">
    <path d="M -38 0 L 38 0 L 30 70 Q 0 80 -30 70 Z" fill="#C68A3E" {...ln} strokeWidth={5} />
    <path d="M -34 22 L 34 22 M -32 44 L 32 44" stroke={INK} strokeWidth={3} opacity={0.6} />
    {[-20, 0, 20].map((cx) => <circle key={cx} cx={cx} cy={-4} r={10} fill="#E63946" stroke={INK} strokeWidth={3} />)}
  </g>
);

/* gift box with a gold ribbon */
const Regalo: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s}) translate(-50 -40)`}>
    <rect x={0} y={20} width={100} height={80} rx={6} fill={K.violeta} {...ln} strokeWidth={5} />
    <rect x={-6} y={0} width={112} height={26} rx={6} fill={K.morado} {...ln} strokeWidth={5} />
    <rect x={42} y={0} width={16} height={100} fill={K.oroClaro} stroke={INK} strokeWidth={4} />
    <path d="M 50 0 Q 20 -30 14 -6 Q 24 6 50 0 Q 80 -30 86 -6 Q 76 6 50 0 Z" fill={K.oroClaro} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* sea with moving waves */
const Mar: React.FC<{w: number; y: number; h: number; color?: string}> = ({w, y, h, color = K.turquesa}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={0} y={y} width={w} height={h} fill={color} />
      <rect x={0} y={y} width={w} height={h * 0.3} fill="#2E9BC4" opacity={0.45} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${-120 + ((f * (1.5 + i * 0.5) + i * 50) % 120)} ${y + h * (0.3 + i * 0.25)} ${Array.from({length: Math.ceil(w / 60) + 3}, () => 'q 30 -14 60 0').join(' ')}`}
          fill="none"
          stroke="white"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}
    </g>
  );
};

const Gaviota: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 4) * 10;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M -30 ${a} Q -15 -14 0 0 Q 15 -14 30 ${a}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
};

/* hearts that float up and fade */
const Corazones: React.FC<{x: number; y: number; n?: number; alto?: number}> = ({x, y, n = 3, alto = 260}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const t = ((f + i * 23) % 70) / 70;
        return (
          <g key={i} opacity={1 - t}>
            <Corazon x={x + i * 34 + Math.sin((f + i * 20) / 8) * 10} y={y - t * alto} s={0.8} fill={i % 2 ? K.oroClaro : '#FF5E8E'} />
          </g>
        );
      })}
    </>
  );
};

/* ---------- PORTADA ---------- */
const PortadaRegalo: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = pop(f, 2, 10);
  const t2 = pop(f, 10, 8);
  const b = pop(f, 24, 7);
  const wave = (k: number) => 130 + Math.sin((f + k * 9) / 5) * 25;
  return (
    <AbsoluteFill>
      <Rayos a={K.pagina} b="#3E2373" cy="62%" vel={0.3} />
      <div style={{position: 'absolute', inset: 0, ...puntos('rgba(255,255,255,0.05)', 30)}} />
      <div
        style={{
          position: 'absolute',
          top: 180,
          width: '100%',
          textAlign: 'center',
          fontFamily: F.titulo,
          fontWeight: 900,
          fontSize: 132,
          lineHeight: 1,
          color: 'white',
          textShadow: `8px 8px 0 ${INK}`,
          transform: `translateY(${(1 - t1) * -300}px) rotate(-2deg)`,
        }}
      >
        Un regalo
      </div>
      <div
        style={{
          position: 'absolute',
          top: 330,
          width: '100%',
          textAlign: 'center',
          fontFamily: F.titulo,
          fontWeight: 900,
          fontSize: 98,
          lineHeight: 1,
          color: K.oroClaro,
          WebkitTextStroke: `9px ${INK}`,
          paintOrder: 'stroke fill',
          textShadow: `9px 9px 0 ${INK}`,
          transform: `scale(${t2}) rotate(-3deg)`,
        }}
      >
        para papá y mamá
      </div>
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 60,
          fontFamily: F.mano,
          fontSize: 52,
          color: 'white',
          textShadow: `4px 4px 0 ${INK}`,
          transform: `scale(${pop(f, 34, 8)}) rotate(-4deg)`,
        }}
      >
        Con amor, Faisuly
      </div>
      <svg width={1080} height={1360} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <clipPath id="regaloCirculo">
            <circle cx={540} cy={1040} r={318} />
          </clipPath>
        </defs>
        <circle cx={540} cy={1040} r={330 + Math.sin(f / 10) * 6} fill={K.oro} stroke={INK} strokeWidth={9} />
        <g clipPath="url(#regaloCirculo)">
          <rect x={200} y={700} width={680} height={700} fill="#FFE29A" />
          <circle cx={690} cy={880} r={60} fill="#FFC93C" stroke={INK} strokeWidth={5} />
          <g transform="translate(222 0)">
            <Mar w={640} y={950} h={200} />
          </g>
          <g transform="translate(200 1150)">
            <path d="M 0 -330 Q 90 -420 190 -300 Q 250 -230 320 -170 Q 380 -120 420 0 L 0 0 Z" fill="#4FA862" stroke={INK} strokeWidth={6} />
            <path d="M 10 -260 Q 100 -330 180 -240 M 10 -200 Q 110 -270 220 -170 M 10 -140 Q 130 -210 270 -100" fill="none" stroke="#2C7A45" strokeWidth={12} strokeDasharray="16 18" strokeLinecap="round" />
          </g>
        </g>
        <g transform={`translate(870 640) rotate(${12 + Math.sin(f / 8) * 4}) scale(${b})`}>
          <Estrella r={130} r2={100} puntas={14} fill="#FF5E8E" stroke={8} />
        </g>
        <Persona quien="abuelo" x={290} y={1330} s={1.02} brazoI={wave(0)} seed={1} />
        <Persona quien="abuela" x={465} y={1330} s={1.02} brazoD={wave(2)} seed={2} />
        <Persona quien="faisuly" x={655} y={1330} s={1.02} brazoD={60} mano={<Regalo s={0.9} />} seed={3} />
        <Persona quien="esposo" x={840} y={1330} s={1.02} brazoD={wave(4)} seed={4} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 870,
          top: 640,
          transform: `translate(-50%,-50%) rotate(${12 + Math.sin(f / 8) * 4}deg) scale(${b})`,
          textAlign: 'center',
          fontFamily: F.sfx,
          color: 'white',
          WebkitTextStroke: `6px ${INK}`,
          paintOrder: 'stroke fill',
          lineHeight: 0.9,
        }}
      >
        <div style={{fontSize: 92}}>¡AL</div>
        <div style={{fontSize: 92}}>MAR!</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 1. UNA VIDA EN EL CAMPO ---------- */
const Campo: React.FC = () => {
  const f = useCurrentFrame();
  const sol = interpolate(f, [0, 70], [330, 140], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)});
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={640} bg="linear-gradient(#F7A1C4, #FFE29A 70%)" delay={0}>
        <g transform={`translate(760 ${sol}) rotate(${f * 0.6})`}>
          <Estrella r={96} r2={72} puntas={12} fill="#FFD966" stroke={5} />
        </g>
        <circle cx={760} cy={sol} r={56} fill="#FFC93C" stroke={INK} strokeWidth={5} />
        <Montanas w={962} base={622} />
        <Casita x={170} y={330} s={0.62} />
        <PalmaCera x={880} y={420} s={0.95} />
        <PalmaCera x={40} y={430} s={0.7} />
        <Persona quien="abuelo" x={290} y={600} s={0.82} brazoD={95 + Math.sin(f / 6) * 8} mirada={1} seed={1} />
        <Persona quien="abuela" x={640} y={600} s={0.82} brazoI={20} manoI={<Canasto />} brazoD={80 + Math.sin(f / 7) * 8} mirada={1} seed={2} />
        <Cafeto x={450} y={640} s={1.05} />
        <Cafeto x={820} y={650} s={1.0} />
        <Cafeto x={90} y={660} s={0.95} />
      </Panel>
      <Panel x={50} y={1090} w={980} h={240} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={14} rot={-0.8}>
        <g transform={`translate(120 112) rotate(${f})`}>
          <Estrella r={62} r2={46} puntas={12} fill="#FFD966" stroke={5} />
        </g>
        <circle cx={120} cy={112} r={36} fill="#FFC93C" stroke={INK} strokeWidth={5} />
        <g transform={`translate(840 112) scale(${pop(f, 30, 8)})`}>
          <circle r={48} fill="#FFF1CF" stroke={INK} strokeWidth={5} />
          <circle cx={20} cy={-12} r={44} fill={K.violeta} />
          <Estrella r={12} r2={6} puntas={5} fill="white" stroke={3} />
        </g>
      </Panel>
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: 1080,
          top: 1160,
          textAlign: 'center',
          fontFamily: F.mano,
          fontSize: 78,
          color: 'white',
          textShadow: `4px 4px 0 ${INK}`,
          transform: `scale(${pop(f, 20, 8)}) rotate(-3deg)`,
        }}
      >
        De sol a sol
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. SIEMPRE PENSANDO EN SUS HIJOS ---------- */
const Alcancia: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={110} ry={80} fill="#F7A1C4" {...ln} />
    <circle cx={96} cy={-10} r={34} fill="#F7A1C4" {...ln} />
    <ellipse cx={122} cy={-6} rx={16} ry={14} fill="#FF7FA8" stroke={INK} strokeWidth={4} />
    <circle cx={92} cy={-28} r={6} fill={INK} />
    <path d="M 70 -46 L 84 -74 L 96 -44" fill="#F7A1C4" {...ln} strokeWidth={5} />
    <rect x={-30} y={-84} width={60} height={12} rx={6} fill={INK} />
    {[-70, -20, 30, 70].map((lx) => <rect key={lx} x={lx - 12} y={62} width={24} height={34} rx={8} fill="#F7A1C4" {...ln} strokeWidth={5} />)}
    <path d="M -110 -10 q -30 -10 -24 -36" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

const Moneda: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={22} ry={22} fill={K.oroClaro} stroke={INK} strokeWidth={4} />
    <ellipse rx={12} ry={12} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
  </g>
);

const Pensando: React.FC = () => {
  const f = useCurrentFrame();
  const caida = (k: number) => {
    const t = ((f - 30 - k * 26) % 52) / 52;
    return f < 30 + k * 26 ? -1 : t;
  };
  const paso = interpolate(f, [0, 150], [0, 160], clamp);
  return (
    <AbsoluteFill>
      <Panel
        x={50}
        y={420}
        w={980}
        h={520}
        bg="#F3E6CC"
        dots="rgba(140,90,36,0.12)"
        delay={0}
        html={
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 16,
              background: K.oroClaro,
              border: `5px solid ${INK}`,
              padding: '8px 18px',
              fontFamily: F.mano,
              fontSize: 38,
              color: INK,
              transform: 'rotate(-2deg)',
            }}
          >
            Hace muchos años...
          </div>
        }
      >
        <g opacity={0.55}>
          <Montanas w={962} base={430} alto={0.8} />
        </g>
        <rect x={0} y={430} width={962} height={80} fill="#D8B98A" stroke={INK} strokeWidth={6} />
        {/* the rural school */}
        <g transform="translate(800 440)">
          <rect x={-120} y={-200} width={240} height={200} fill="white" {...ln} />
          <path d="M -140 -195 L 0 -270 L 140 -195 Z" fill="#C8553D" {...ln} />
          <rect x={-30} y={-110} width={60} height={110} fill="#2E86DE" {...ln} strokeWidth={5} />
          <rect x={-100} y={-170} width={180} height={44} rx={6} fill="#FFF8E7" stroke={INK} strokeWidth={4} />
          <text x={-10} y={-138} textAnchor="middle" fontFamily={F.mano} fontSize={30} fill={INK}>
            ESCUELA
          </text>
        </g>
        <g transform={`translate(${paso} 0)`}>
          <Persona quien="abuela" joven x={170} y={490} s={0.72} camina brazoD={30} seed={2} />
          <Persona quien="nina" x={290} y={490} s={0.85} camina brazoI={35} seed={3} boca="abierta" />
          <Persona quien="abuelo" joven x={410} y={490} s={0.72} camina brazoI={30} seed={1} />
        </g>
      </Panel>
      <Panel x={50} y={970} w={980} h={360} bg="#2A1650" dots="rgba(255,255,255,0.06)" delay={14} rot={0.6}>
        <rect x={60} y={40} width={170} height={150} fill="#1B1235" stroke="#FFF1CF" strokeWidth={6} />
        <circle cx={170} cy={90} r={30} fill="#FFF1CF" />
        <circle cx={184} cy={80} r={28} fill="#1B1235" />
        <path d="M 145 40 L 145 190 M 60 115 L 230 115" stroke="#FFF1CF" strokeWidth={5} />
        <rect x={300} y={260} width={420} height={24} rx={6} fill="#8C5A24" {...ln} strokeWidth={5} />
        <g transform="translate(510 180)">
          <Alcancia />
        </g>
        {[0, 1, 2].map((k) => {
          const t = caida(k);
          return t < 0 ? null : <Moneda key={k} x={510} y={-20 + t * 100} />;
        })}
        <Persona quien="abuela" joven x={190} y={345} s={0.55} brazoD={70} seed={2} />
        <Persona quien="abuelo" joven x={830} y={345} s={0.55} brazoI={20} seed={1} />
        <Corazones x={760} y={130} n={2} alto={110} />
      </Panel>
      <Sfx x={560} y={1015} texto="¡CLINK!" size={76} delay={34} rot={-8} />
    </AbsoluteFill>
  );
};

/* ---------- 3. ¡LLEGÓ EL MOMENTO! ---------- */
const Momento: React.FC = () => {
  const f = useCurrentFrame();
  const nube = pop(f, 22, 9);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg={K.lila} rayos={[K.lila, '#C5AEEA']} rayosC={['30%', '80%']} delay={0}>
        {/* thought bubble with the dream: mom and dad at the sea */}
        <g opacity={nube > 0.02 ? 1 : 0} transform={`translate(620 270) scale(${nube})`}>
          <circle cx={-250} cy={250} r={16} fill="white" {...ln} />
          <circle cx={-205} cy={200} r={24} fill="white" {...ln} />
          <path
            d="M -270 40 Q -300 -80 -180 -110 Q -150 -220 -20 -200 Q 80 -260 170 -190 Q 300 -190 290 -70 Q 340 40 250 110 Q 200 200 60 170 Q -60 220 -150 160 Q -290 160 -270 40 Z"
            fill="white"
            {...ln}
          />
          <defs>
            <clipPath id="sueno">
              <ellipse cx={10} cy={-10} rx={250} ry={150} />
            </clipPath>
          </defs>
          <g clipPath="url(#sueno)">
            <rect x={-260} y={-170} width={540} height={330} fill="#BEE7FF" />
            <circle cx={170} cy={-90} r={36} fill="#FFC93C" stroke={INK} strokeWidth={4} />
            <g transform="translate(-260 0)">
              <Mar w={540} y={-20} h={90} />
            </g>
            <rect x={-260} y={70} width={540} height={100} fill="#F6D9A8" />
            <Persona quien="abuela" ropa="destino" x={-40} y={140} s={0.36} brazoI={150} brazoD={150} boca="abierta" seed={2} />
            <Persona quien="abuelo" ropa="destino" x={60} y={140} s={0.36} brazoD={140} boca="abierta" seed={1} />
          </g>
        </g>
        <Persona quien="esposo" x={560} y={890} s={1.12} brazoI={20} seed={4} mirada={-1} />
        <Persona quien="faisuly" x={300} y={890} s={1.12} brazoD={tramo(f, 40, 52, 10, 150)} boca={f > 50 ? 'abierta' : 'sonrisa'} mirada={1} seed={3} />
        <Corazones x={760} y={700} n={3} alto={240} />
      </Panel>
      <Sfx x={260} y={560} texto="¡YA SÉ!" size={110} delay={48} rot={-10} />
    </AbsoluteFill>
  );
};

/* ---------- 4. UN REGALO CON VISTA AL MAR (the chat with Claudia) ---------- */
const Mensaje: React.FC<{d: number; yo?: boolean; children: React.ReactNode}> = ({d, yo = true, children}) => {
  const f = useCurrentFrame();
  const p = pop(f, d, 9);
  return (
    <div
      style={{
        alignSelf: yo ? 'flex-end' : 'flex-start',
        maxWidth: 330,
        background: yo ? K.lavanda : 'white',
        border: `4px solid ${INK}`,
        borderRadius: yo ? '26px 26px 6px 26px' : '26px 26px 26px 6px',
        padding: '12px 18px',
        fontFamily: F.globo,
        fontWeight: 700,
        fontSize: 31,
        color: '#251547',
        transform: `scale(${p}) translateY(${(1 - p) * 30}px)`,
        transformOrigin: yo ? '100% 100%' : '0% 100%',
        opacity: p > 0.02 ? 1 : 0,
        boxShadow: `4px 4px 0 ${K.sombra}`,
      }}
    >
      {children}
    </div>
  );
};

const ReservaRegalo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={440} h={910} bg={K.rosa} dots="rgba(91,44,145,0.14)" delay={2} rot={-1}>
        <Persona quien="esposo" x={320} y={890} s={1.12} brazoI={20} seed={4} mirada={-1} />
        <Persona quien="faisuly" x={150} y={890} s={1.12} brazoD={tramo(f, 8, 20, 10, 55)} mano={<Celular s={1.2} brillo={f % 20 < 10 && f > 20} />} mirada={1} seed={3} />
      </Panel>
      <Panel
        x={520}
        y={420}
        w={510}
        h={910}
        bg={K.morado}
        rayos={[K.morado, '#6634A3']}
        delay={8}
        rot={1}
        html={
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 46,
              width: 412,
              height: 800,
              background: '#F1EEF6',
              border: `10px solid ${INK}`,
              borderRadius: 54,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{background: K.morado, padding: '28px 20px 16px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: `4px solid ${INK}`}}>
              <ClaudiaCara size={62} />
              <div style={{fontFamily: F.titulo, fontWeight: 900, fontSize: 34, color: 'white'}}>77Rentals</div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 16, padding: 18}}>
              <Mensaje d={16}>¡Hola, Claudia!</Mensaje>
              <Mensaje d={30}>Es un regalo para mis papás</Mensaje>
              <Mensaje d={46}>Cartagena, con vista al mar</Mensaje>
              <Mensaje d={62}>Llegamos el 15 de enero</Mensaje>
              <Mensaje d={84} yo={false}>
                ¡Qué regalo tan bonito! Ya te ayudo.
              </Mensaje>
            </div>
          </div>
        }
      />
      <Sfx x={880} y={440} texto="¡PING!" size={96} delay={18} rot={8} />
      <div
        style={{
          position: 'absolute',
          left: 270 - 135,
          top: 610 - 135,
          width: 270,
          height: 270,
          borderRadius: '50%',
          border: `9px solid ${INK}`,
          boxShadow: `10px 10px 0 ${K.sombra}`,
          overflow: 'hidden',
          background: K.lavanda,
          transform: `scale(${pop(f, 80, 8)})`,
        }}
      >
        <Rayos a={K.lavanda} b="#D8CBF6" />
        <svg width={252} height={252} viewBox="-150 -540 300 300" style={{position: 'absolute', inset: 0}}>
          <Persona quien="claudia" x={0} y={0} telefono habla={f > 84} mirada={-1} seed={5} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 5. ¡LA GRAN SORPRESA! ---------- */
const Lagrima: React.FC<{x: number; y: number; d: number}> = ({x, y, d}) => {
  const f = useCurrentFrame();
  const t = ((f + d) % 30) / 30;
  return <path transform={`translate(${x} ${y + t * 40})`} opacity={1 - t} d="M 0 -12 Q 10 4 0 10 Q -10 4 0 -12 Z" fill="#8ED1FC" stroke={INK} strokeWidth={3} />;
};

const Sorpresa: React.FC = () => {
  const f = useCurrentFrame();
  const tarjeta = pop(f, 16, 8);
  const brinco = Math.abs(Math.sin(f / 6)) * 26;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg={K.rosa} rayos={[K.rosa, '#F9B8D3']} rayosC={['50%', '30%']} delay={0}>
        <g transform={`translate(481 150) scale(${tarjeta * 0.9}) rotate(${-4 + Math.sin(f / 10) * 2})`}>
          <rect x={-230} y={-120} width={460} height={240} rx={18} fill="white" {...ln} strokeWidth={7} />
          <rect x={-230} y={-120} width={460} height={60} rx={18} fill={K.morado} />
          <rect x={-230} y={-80} width={460} height={20} fill={K.morado} />
          <path d="M -230 -60 L 230 -60" stroke={INK} strokeWidth={7} />
          <text x={0} y={-75} textAnchor="middle" fontFamily={F.sfx} fontSize={40} fill="white" letterSpacing={3}>
            ¡NOS VAMOS AL MAR!
          </text>
          <text x={0} y={10} textAnchor="middle" fontFamily={F.titulo} fontWeight={900} fontSize={58} fill={K.morado}>
            Cartagena
          </text>
          <text x={0} y={72} textAnchor="middle" fontFamily={F.mano} fontSize={40} fill={INK}>
            15 de enero
          </text>
          <path d="M -200 100 q 25 -14 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0" fill="none" stroke={K.turquesa} strokeWidth={6} strokeLinecap="round" />
        </g>
        {/* the news is still a secret: Faisuly and her husband hand the gift to whoever is watching */}
        <Persona quien="esposo" x={690} y={890} s={1.08} brazoI={20} brazoD={140 + Math.sin(f / 5) * 15} seed={4} />
        {/* the gift is Faisuly's: she holds it out to her parents */}
        <Persona quien="faisuly" x={360} y={890} s={1.08} brazoD={tramo(f, 6, 18, 20, 75)} mano={<Regalo s={1.5} />} boca="abierta" seed={3} />
        <Corazones x={520} y={600} n={3} alto={240} />
      </Panel>
      <Sfx x={540} y={762} texto="¡SORPRESA!" size={100} delay={30} rot={-6} />
    </AbsoluteFill>
  );
};

/* ---------- 6. RUMBO AL MAR ---------- */
const Rumbo: React.FC = () => {
  const f = useCurrentFrame();
  const r = tramo(f, 20, 90);
  /* the route from the mountains (bottom left) up to Cartagena by the sea (top right) */
  const ruta = 'M 230 450 C 300 360 420 400 470 320 C 520 240 640 280 700 205';
  const largo = 640;
  const px = 230 + (700 - 230) * r;
  const py = 450 - (450 - 205) * r - Math.sin(r * Math.PI) * 40;
  const avanza = interpolate(f, [0, 160], [-40, 120], clamp);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={560} bg="#F6E7C1" delay={0}>
        {/* the Caribbean sea along the top */}
        <path d="M 0 0 L 962 0 L 962 150 Q 880 190 800 160 Q 720 130 650 175 Q 560 220 470 170 Q 380 120 300 160 Q 200 200 120 150 Q 60 120 0 140 Z" fill={K.cielo} stroke={INK} strokeWidth={6} />
        <path d="M 360 60 q 20 -10 40 0 t 40 0 M 560 90 q 20 -10 40 0 t 40 0 M 800 60 q 20 -10 40 0 t 40 0" fill="none" stroke="white" strokeWidth={5} strokeLinecap="round" />
        <text x={430} y={52} fontFamily={F.mano} fontSize={34} fill="#1F5F8B">
          Mar Caribe
        </text>
        {/* mountains of the coffee region */}
        <g transform="translate(80 520)">
          <path d="M 0 0 L 70 -110 L 130 -40 L 190 -150 L 280 0 Z" fill="#4FA862" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 170 -120 L 190 -150 L 212 -116" fill="white" stroke={INK} strokeWidth={4} />
        </g>
        <text x={40} y={540} fontFamily={F.mano} fontSize={34} fill={INK}>
          Eje Cafetero
        </text>
        <path d={ruta} fill="none" stroke={K.morado} strokeWidth={10} strokeDasharray="22 16" strokeLinecap="round" opacity={0.25} />
        <path d={ruta} fill="none" stroke={K.morado} strokeWidth={10} strokeLinecap="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - r)} />
        <g transform={`translate(${px} ${py})`}>
          <Corazon x={0} y={0} s={1.2} fill="#FF5E8E" />
        </g>
        {/* Cartagena pin */}
        <g transform={`translate(700 205) scale(${pop(f, 70, 7)})`}>
          <path d="M 0 0 C -40 -40 -40 -100 0 -100 C 40 -100 40 -40 0 0 Z" fill={K.coral} stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={-66} r={14} fill="white" stroke={INK} strokeWidth={4} />
        </g>
        <text x={826} y={268} textAnchor="middle" fontFamily={F.titulo} fontWeight={900} fontSize={44} fill={K.morado} opacity={interpolate(f, [70, 80], [0, 1], clamp)}>
          Cartagena
        </text>
        {/* calendar page */}
        <g transform={`translate(800 390) rotate(6) scale(${pop(f, 6, 9)})`}>
          <rect x={-95} y={-95} width={190} height={190} rx={14} fill="white" {...ln} strokeWidth={7} />
          <rect x={-95} y={-95} width={190} height={56} rx={14} fill={K.morado} />
          <rect x={-95} y={-60} width={190} height={21} fill={K.morado} />
          <text x={0} y={-52} textAnchor="middle" fontFamily={F.sfx} fontSize={40} fill="white" letterSpacing={2}>
            ENERO
          </text>
          <text x={0} y={60} textAnchor="middle" fontFamily={F.sfx} fontSize={104} fill={INK}>
            15
          </text>
          <ellipse cx={0} cy={24} rx={66} ry={54} fill="none" stroke="#E63946" strokeWidth={7} strokeDasharray={380} strokeDashoffset={380 * (1 - tramo(f, 24, 44))} />
        </g>
      </Panel>
      <Panel x={50} y={1010} w={980} h={320} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={14} rot={-0.6}>
        <rect x={0} y={270} width={962} height={40} fill="#5B2C91" />
        <g transform={`translate(${avanza} 0)`}>
          <Persona quien="abuelo" x={160} y={290} s={0.55} camina brazoD={10} mano={<Maleta color={K.coral} />} seed={1} />
          <Persona quien="abuela" x={310} y={290} s={0.55} camina seed={2} />
          <Persona quien="faisuly" x={460} y={290} s={0.55} camina brazoD={10} mano={<Maleta color={K.oroClaro} />} seed={3} />
          <Persona quien="esposo" x={610} y={290} s={0.55} camina brazoD={10} mano={<Maleta color={K.turquesa} />} seed={4} />
        </g>
      </Panel>
    </AbsoluteFill>
  );
};

/* ---------- 7. ¡BIENVENIDOS A CARTAGENA! (the apartment with a sea view) ---------- */
const VistaMar: React.FC = () => {
  const f = useCurrentFrame();
  const cortina = Math.sin(f / 12) * 10;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={640} bg={K.lavanda} delay={0}>
        {/* big window */}
        <rect x={130} y={30} width={700} height={400} fill="#BEE7FF" {...ln} strokeWidth={8} />
        <g transform={`translate(700 110) rotate(${f})`}>
          <Estrella r={56} r2={42} puntas={12} fill="#FFD966" stroke={4} />
        </g>
        <circle cx={700} cy={110} r={34} fill="#FFC93C" stroke={INK} strokeWidth={4} />
        <Nube x={280 + Math.sin(f / 30) * 20} y={90} s={0.7} />
        <defs>
          <clipPath id="ventanaMar">
            <rect x={134} y={34} width={692} height={392} />
          </clipPath>
        </defs>
        <g clipPath="url(#ventanaMar)">
          <g transform="translate(134 0)">
            <Mar w={692} y={190} h={240} />
          </g>
          {/* a little boat */}
          <g transform={`translate(${300 + ((f * 0.8) % 300)} ${230 + Math.sin(f / 6) * 4})`}>
            <path d="M -36 0 L 36 0 L 24 18 L -24 18 Z" fill="white" stroke={INK} strokeWidth={4} />
            <path d="M 0 0 L 0 -46 L 28 -6 Z" fill={K.coral} stroke={INK} strokeWidth={4} />
          </g>
        </g>
        <rect x={110} y={420} width={740} height={26} rx={6} fill="white" {...ln} />
        {/* curtains */}
        <path d={`M 70 10 L 190 10 Q ${170 + cortina} 230 ${150 + cortina} 460 L 70 460 Z`} fill={K.violeta} {...ln} />
        <path d={`M 892 10 L 772 10 Q ${792 - cortina} 230 ${812 - cortina} 460 L 892 460 Z`} fill={K.violeta} {...ln} />
        <rect x={50} y={0} width={862} height={22} rx={8} fill={K.oro} {...ln} strokeWidth={5} />
        <rect x={0} y={520} width={962} height={110} fill="#E9D8B4" stroke={INK} strokeWidth={6} />
        <Persona quien="abuela" ropa="destino" x={260} y={600} s={0.72} brazoD={135} boca="o" mirada={1} seed={2} />
        <Persona quien="abuelo" ropa="destino" x={430} y={600} s={0.72} brazoI={20} boca="abierta" seed={1} />
        <Persona quien="faisuly" ropa="destino" x={620} y={600} s={0.72} brazoI={60} seed={3} />
        <Persona quien="esposo" ropa="destino" x={780} y={600} s={0.72} brazoI={20} brazoD={30} seed={4} />
        <Corazones x={650} y={300} n={3} alto={200} />
      </Panel>
      <Sfx x={230} y={520} texto="¡WOW!" size={110} delay={20} rot={-12} />
      <Panel x={50} y={1090} w={980} h={240} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={14} rot={-0.8} />
      <Globo x={90} y={1112} w={680} delay={26} cola="no" size={34}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <ClaudiaCara size={70} />
          <span>¡Bienvenidos! Que disfruten mucho el mar.</span>
        </div>
      </Globo>
      <Globo x={600} y={1232} w={390} delay={52} cola="no" bg={K.lavanda} size={36} center>
        ¡Gracias, Claudia!
      </Globo>
    </AbsoluteFill>
  );
};

/* ---------- 8. ¡POR FIN, EL MAR! ---------- */
const ElMar: React.FC = () => {
  const f = useCurrentFrame();
  const ola = Math.sin(f / 14);
  const orilla = 650 + ola * 28;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg="linear-gradient(#8ED1FC, #FFE6F0 45%)" delay={0}>
        <g transform={`translate(860 100) rotate(${f})`}>
          <Estrella r={84} r2={62} puntas={12} fill="#FFD966" stroke={5} />
        </g>
        <circle cx={860} cy={100} r={50} fill="#FFC93C" stroke={INK} strokeWidth={5} />
        <Gaviota x={150 + f * 1.2} y={120} />
        <Gaviota x={240 + f * 1.2} y={170} s={0.7} />
        <Mar w={962} y={300} h={380} />
        <path d={`M 0 ${orilla} Q 240 ${orilla - 30} 480 ${orilla} Q 720 ${orilla + 30} 962 ${orilla} L 962 892 L 0 892 Z`} fill="#F6D9A8" stroke={INK} strokeWidth={6} />
        <path
          d={`M 0 ${orilla + 4} Q 120 ${orilla + 26} 240 ${orilla + 6} Q 360 ${orilla - 14} 480 ${orilla + 8} Q 600 ${orilla + 30} 720 ${orilla + 10} Q 840 ${orilla - 8} 962 ${orilla + 6}`}
          fill="none"
          stroke="white"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <Persona quien="abuela" ropa="destino" x={300} y={740} s={0.95} brazoI={150 + Math.sin(f / 5) * 10} brazoD={150 - Math.sin(f / 5) * 10} boca="abierta" seed={2} />
        <Persona quien="abuelo" ropa="destino" x={510} y={740} s={0.95} brazoI={20} brazoD={130 + Math.sin(f / 4) * 25} boca="abierta" salto={Math.abs(Math.sin(f / 7)) * 18} seed={1} />
        {/* the waves wash over their feet */}
        <path d={`M 180 ${742 + ola * 6} q 40 -12 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        <Persona quien="faisuly" ropa="destino" x={730} y={870} s={0.9} brazoD={40} seed={3} />
        <Persona quien="esposo" ropa="destino" x={870} y={870} s={0.9} brazoI={40} seed={4} />
        <Corazones x={760} y={420} n={3} alto={220} />
      </Panel>
      <Sfx x={500} y={600} texto="¡EL MAR!" size={150} delay={16} rot={-6} />
    </AbsoluteFill>
  );
};

/* ---------- 9. GRACIAS, PAPÁ Y MAMÁ ---------- */
const Gracias: React.FC = () => {
  const f = useCurrentFrame();
  const sol = interpolate(f, [0, 200], [300, 360], clamp);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg="linear-gradient(#5B2C91, #F7A1C4 40%, #FFB86B 52%)" delay={0}>
        <circle cx={481} cy={sol} r={110} fill="#FFC93C" stroke={INK} strokeWidth={6} />
        <Mar w={962} y={380} h={200} color="#3D8FB5" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={430 + k * 8 - k * k * 6} y={400 + k * 40} width={100 - k * 14} height={8} rx={4} fill="#FFE29A" opacity={0.8} />
        ))}
        <rect x={0} y={580} width={962} height={312} fill="#F0C88E" stroke={INK} strokeWidth={6} />
        <Persona quien="faisuly" ropa="destino" x={220} y={860} s={1.0} brazoD={62} seed={3} />
        <Persona quien="esposo" ropa="destino" x={760} y={860} s={1.0} brazoI={62} seed={4} />
        <Persona quien="abuela" ropa="destino" x={400} y={860} s={1.0} brazoI={62} brazoD={62} seed={2} />
        <Persona quien="abuelo" ropa="destino" x={580} y={860} s={1.0} brazoI={62} brazoD={62} seed={1} />
        <Corazones x={430} y={380} n={4} alto={300} />
      </Panel>
      <Globo x={80} y={470} w={470} delay={24} cola="izq" colaX={120} size={40}>
        ¡Gracias por todo! Los amo.
      </Globo>

    </AbsoluteFill>
  );
};

/* ---------- CUENTA REGRESIVA: days left until the trip ---------- */
/* the days from 24 Dec (when Faisuly gives the video) to 15 Jan, ticked one by one on a calendar */
const DIAS: {d: number; mes: 'dic' | 'ene'}[] = [
  ...[25, 26, 27, 28, 29, 30, 31].map((d) => ({d, mes: 'dic' as const})),
  ...Array.from({length: 15}, (_, i) => ({d: i + 1, mes: 'ene' as const})),
];
const HojaCalendario: React.FC<{x: number; y: number; mes: string; dia: string; color: string; rot: number; delay: number; children?: React.ReactNode}> = ({x, y, mes, dia, color, rot, delay, children}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${pop(f, delay, 9)})`}>
      <rect x={-105} y={-110} width={210} height={220} rx={16} fill="white" {...ln} strokeWidth={7} />
      <rect x={-105} y={-110} width={210} height={62} rx={16} fill={color} />
      <rect x={-105} y={-70} width={210} height={22} fill={color} />
      <path d="M -105 -48 L 105 -48" stroke={INK} strokeWidth={6} />
      <text x={0} y={-62} textAnchor="middle" fontFamily={F.sfx} fontSize={38} fill="white" letterSpacing={2}>
        {mes}
      </text>
      <text x={0} y={62} textAnchor="middle" fontFamily={F.sfx} fontSize={112} fill={INK}>
        {dia}
      </text>
      {children}
    </g>
  );
};

const Cuenta: React.FC = () => {
  const f = useCurrentFrame();
  const inicio = 26;
  const cada = 3;
  const hechos = Math.max(0, Math.min(DIAS.length, Math.floor((f - inicio) / cada) + 1));
  const listo = pop(f, inicio + DIAS.length * cada, 6);
  const celda = 76;
  const gap = 6;
  const x0 = (962 - (11 * celda + 10 * gap)) / 2;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={600} bg={K.morado} rayos={[K.morado, '#6634A3']} rayosC={['50%', '30%']} delay={0}>
        <HojaCalendario x={150} y={150} mes="DICIEMBRE" dia="24" color={K.violeta} rot={-6} delay={4}>
          <g transform="translate(70 -10) rotate(12)">
            <Regalo s={0.55} />
          </g>
        </HojaCalendario>
        <HojaCalendario x={812} y={150} mes="ENERO" dia="15" color={K.coral} rot={6} delay={10}>
          <ellipse cx={0} cy={28} rx={78} ry={60} fill="none" stroke="#E63946" strokeWidth={7} strokeDasharray={420} strokeDashoffset={420 * (1 - tramo(f, inicio + DIAS.length * cada, inicio + DIAS.length * cada + 16))} />
        </HojaCalendario>
        {/* dashed arrow from the gift day to the trip day */}
        <path d="M 270 150 Q 481 60 690 150" fill="none" stroke={K.oroClaro} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" />
        <path d="M 668 128 L 694 152 L 662 166" fill="none" stroke={K.oroClaro} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        {DIAS.map((c, i) => {
          const col = i % 11;
          const fila = Math.floor(i / 11);
          const x = x0 + col * (celda + gap);
          const y = 345 + fila * (celda + 34);
          const ok = i < hechos;
          const ultimo = i === DIAS.length - 1;
          const p = pop(f, 14 + i, 10);
          return (
            <g key={i} transform={`translate(${x + celda / 2} ${y + celda / 2}) scale(${p})`}>
              <rect x={-celda / 2} y={-celda / 2} width={celda} height={celda} rx={10} fill={ultimo ? K.coral : c.mes === 'dic' ? K.lavanda : '#FFE29A'} stroke={INK} strokeWidth={5} />
              <text x={0} y={-celda / 2 + 20} textAnchor="middle" fontFamily={F.globo} fontWeight={700} fontSize={16} fill={INK}>
                {c.mes === 'dic' ? 'DIC' : 'ENE'}
              </text>
              <text x={0} y={22} textAnchor="middle" fontFamily={F.sfx} fontSize={42} fill={INK}>
                {c.d}
              </text>
              {ok && !ultimo && (
                <g transform="translate(29 29) scale(0.8)">
                  <circle r={14} fill={K.turquesa} stroke={INK} strokeWidth={3} />
                  <path d="M -7 0 L -2 6 L 8 -6" fill="none" stroke="white" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
              {ultimo && ok && <Corazon x={24} y={-26} s={0.7} fill="#FF5E8E" />}
            </g>
          );
        })}
      </Panel>
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 545,
          transform: `translate(-50%,-50%) rotate(-3deg) scale(${1 + listo * 0.12})`,
          textAlign: 'center',
          fontFamily: F.sfx,
          color: 'white',
          WebkitTextStroke: `8px ${INK}`,
          paintOrder: 'stroke fill',
          textShadow: `6px 6px 0 ${INK}`,
          lineHeight: 0.9,
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{fontSize: 46, color: K.oroClaro}}>¡FALTAN</div>
        <div style={{fontSize: 130}}>{hechos}</div>
        <div style={{fontSize: 46, color: K.oroClaro}}>DÍAS!</div>
      </div>
      <Panel x={50} y={1050} w={980} h={280} bg={K.lila} dots="rgba(91,44,145,0.14)" delay={14} rot={-0.6}>
        <rect x={0} y={232} width={962} height={40} fill={K.violeta} />
        <Persona quien="abuela" x={200} y={250} s={0.48} brazoI={140 + Math.sin(f / 5) * 12} boca="abierta" seed={2} />
        <Persona quien="abuelo" x={330} y={250} s={0.48} brazoD={20} mano={<Maleta color={K.coral} />} seed={1} />
        <Persona quien="faisuly" x={630} y={250} s={0.48} brazoD={130 + Math.sin(f / 4) * 14} seed={3} />
        <Persona quien="esposo" x={760} y={250} s={0.48} brazoI={20} mano={<Maleta color={K.oroClaro} />} seed={4} />
        <Corazones x={460} y={150} n={3} alto={120} />
      </Panel>
    </AbsoluteFill>
  );
};

export const ESCENAS_REGALO: Record<string, {comp: React.FC; min: number; sinCabecera?: boolean}> = {
  regaloPortada: {comp: PortadaRegalo, min: 130, sinCabecera: true},
  campo: {comp: Campo, min: 140},
  pensando: {comp: Pensando, min: 150},
  momento: {comp: Momento, min: 140},
  reservaRegalo: {comp: ReservaRegalo, min: 150},
  sorpresa: {comp: Sorpresa, min: 140},
  cuenta: {comp: Cuenta, min: 140},
  rumbo: {comp: Rumbo, min: 140},
  vistaMar: {comp: VistaMar, min: 140},
  elMar: {comp: ElMar, min: 150},
  gracias: {comp: Gracias, min: 160},
};
