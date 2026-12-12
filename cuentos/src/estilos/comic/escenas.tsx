/* ESTILO CÓMIC: the scene library. Each scene draws its panels for the area between the header
   (y 420) and the caption box (y 1360). Page coordinates are 1080 x 1920. */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Celular, ClaudiaCara, INK, Maleta, Perro, Persona, ln} from './personajes';
import {ESCENAS_REGALO} from './escenas-regalo';
import {Corazon, Estrella, F, Globo, K, Nube, Panel, Rayos, Sfx, clamp, pop, puntos, tramo} from './kit';

/* ---------- PORTADA ---------- */
const Portada: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = pop(f, 2, 10);
  const t2 = pop(f, 10, 8);
  const b = pop(f, 22, 7);
  const wave = (k: number) => 130 + Math.sin((f + k * 9) / 5) * 25;
  return (
    <AbsoluteFill>
      <Rayos a={K.pagina} b="#3E2373" cy="62%" vel={0.3} />
      <div style={{position: 'absolute', inset: 0, ...puntos('rgba(255,255,255,0.05)', 30)}} />
      <div
        style={{
          position: 'absolute',
          top: 190,
          width: '100%',
          textAlign: 'center',
          fontFamily: F.titulo,
          fontWeight: 900,
          fontSize: 118,
          lineHeight: 1,
          color: 'white',
          textShadow: `8px 8px 0 ${INK}`,
          transform: `translateY(${(1 - t1) * -300}px) rotate(-2deg)`,
        }}
      >
        ¿Cómo reservar
      </div>
      <div
        style={{
          position: 'absolute',
          top: 330,
          width: '100%',
          textAlign: 'center',
          fontFamily: F.titulo,
          fontWeight: 900,
          fontSize: 132,
          lineHeight: 1,
          color: K.oroClaro,
          WebkitTextStroke: `10px ${INK}`,
          paintOrder: 'stroke fill',
          textShadow: `10px 10px 0 ${INK}`,
          transform: `scale(${t2}) rotate(-4deg)`,
        }}
      >
        con 77Rentals?
      </div>
      <svg width={1080} height={1360} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={540} cy={1040} r={300 + Math.sin(f / 10) * 8} fill={K.oro} stroke={INK} strokeWidth={9} />
        <circle cx={540} cy={1040} r={240} fill={K.oroClaro} />
        <g transform={`translate(860 640) rotate(${12 + Math.sin(f / 8) * 4}) scale(${b})`}>
          <Estrella r={130} r2={100} puntas={14} fill="#FF5E8E" stroke={8} />
        </g>
        <Persona quien="papa" x={330} y={1330} s={1.05} brazoI={wave(0)} seed={1} />
        <Persona quien="mama" x={560} y={1330} s={1.05} brazoI={15} brazoD={wave(2)} seed={2} />
        <Persona quien="nina" x={760} y={1330} s={1.05} brazoI={150} brazoD={150} boca="abierta" salto={Math.abs(Math.sin(f / 6)) * 40} seed={3} />
        <Perro x={150} y={1330} s={0.95} salto={Math.abs(Math.sin(f / 7)) * 30} seed={1} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 860,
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
        <div style={{fontSize: 120}}>10</div>
        <div style={{fontSize: 56}}>PASOS</div>
      </div>
      <Sfx x={190} y={660} texto="¡FÁCIL!" size={96} color="white" rot={-12} delay={30} />
    </AbsoluteFill>
  );
};

/* ---------- 1. PLANEA TU VIAJE ---------- */
const Planea: React.FC = () => {
  const f = useCurrentFrame();
  const circle = tramo(f, 22, 50);
  const cal = (
    <g transform={`translate(560 40) rotate(${Math.sin(f / 12) * 1.5} 170 0)`}>
      <rect x={0} y={0} width={340} height={380} rx={16} fill="white" {...ln} />
      <rect x={0} y={0} width={340} height={80} rx={16} fill={K.coral} {...ln} />
      <text x={170} y={56} textAnchor="middle" fontFamily={F.mano} fontSize={38} fill="white">
        ¡Vacaciones!
      </text>
      {[70, 170, 270].map((x) => (
        <rect key={x} x={x - 8} y={-18} width={16} height={36} rx={8} fill={K.oro} stroke={INK} strokeWidth={4} />
      ))}
      {Array.from({length: 28}, (_, i) => {
        const c = i % 7;
        const r = Math.floor(i / 7);
        return (
          <text key={i} x={30 + c * 47} y={130 + r * 66} textAnchor="middle" fontFamily={F.globo} fontWeight={700} fontSize={30} fill={K.morado}>
            {i + 1}
          </text>
        );
      })}
      <path
        d="M 0 225 Q -10 180 170 182 Q 350 182 336 228 Q 330 262 170 262 Q 10 262 6 228"
        fill="none"
        stroke={K.oro}
        strokeWidth={9}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - circle}
        transform="translate(4 0)"
      />
      <g transform={`translate(300 330) scale(${pop(f, 50, 6)})`}>
        <Corazon x={0} y={0} s={1.1} />
      </g>
    </g>
  );
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={560} bg={K.lavanda} dots="rgba(91,44,145,0.12)" delay={4}>
        <rect x={0} y={480} width={980} height={80} fill="#9C7BD9" />
        {cal}
        <Persona quien="papa" x={130} y={650} brazoD={25} seed={1} mirada={1} />
        <Persona quien="nina" x={290} y={640} brazoI={150} brazoD={150} boca="abierta" salto={Math.abs(Math.sin(f / 5)) * 26} seed={3} />
        <Persona quien="mama" x={450} y={650} brazoD={tramo(f, 10, 22, 10, 115)} mirada={1} seed={2} />
      </Panel>
      <Panel x={50} y={1010} w={470} h={320} bg={K.oroClaro} rayos={['#F4C542', '#FFD966']} delay={14} rot={-1.5}>
        <g transform={`translate(225 150) rotate(${-6 + Math.sin(f / 10) * 2})`}>
          <rect x={-170} y={-100} width={340} height={200} fill="#FFF3A8" {...ln} />
          <rect x={-50} y={-116} width={100} height={30} fill="rgba(201,182,242,0.85)" />
          <text x={0} y={-18} textAnchor="middle" fontFamily={F.mano} fontSize={40} fill={K.morado}>
            ¡Nos vamos
          </text>
          <text x={0} y={42} textAnchor="middle" fontFamily={F.mano} fontSize={40} fill={K.morado}>
            de viaje!
          </text>
        </g>
      </Panel>
      <Panel x={550} y={1010} w={480} h={320} bg={K.rosa} dots="rgba(255,255,255,0.35)" delay={22} rot={1.5}>
        <Perro x={200} y={300} s={1.05} salto={Math.abs(Math.sin(f / 6)) * 18} seed={2} />
      </Panel>
      <Sfx x={920} y={1070} texto="¡GUAU!" size={78} delay={34} rot={10} color="white" />
      <Sfx x={330} y={500} texto="¡SÍ!" size={100} delay={18} rot={-10} />
    </AbsoluteFill>
  );
};

/* ---------- 2. BUSCA TUS VUELOS ---------- */
const Avion: React.FC = () => (
  <g>
    <path d="M -150 0 Q -150 -34 -110 -38 L 110 -38 Q 160 -38 170 0 Q 160 34 110 34 L -110 34 Q -150 34 -150 0 Z" fill="white" {...ln} />
    <path d="M -130 -36 L -175 -110 L -120 -110 L -80 -36 Z" fill={K.morado} {...ln} />
    <path d="M -20 10 L -80 100 L -20 100 L 50 10 Z" fill={K.morado} {...ln} />
    <path d="M -150 8 L 165 8" stroke={K.oro} strokeWidth={10} />
    {[-70, -30, 10, 50, 90].map((x) => (
      <circle key={x} cx={x} cy={-12} r={10} fill={K.cielo} stroke={INK} strokeWidth={4} />
    ))}
    <path d="M 130 -30 Q 160 -20 164 -4 L 130 -4 Z" fill={K.cielo} stroke={INK} strokeWidth={4} />
  </g>
);
const Vuelos: React.FC = () => {
  const f = useCurrentFrame();
  const px = interpolate(f, [6, 70], [-260, 560], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
  const check = pop(f, 58, 7);
  const lupa = interpolate(f, [24, 54], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={500} bg={`linear-gradient(${K.cielo}, ${K.lavanda})`} delay={2}>
        {[0, 1, 2].map((i) => (
          <Nube key={i} x={((i * 380 + 900 - f * 3) % 1300) - 120} y={90 + i * 110} s={1 - i * 0.15} />
        ))}
        <g transform={`translate(${px} ${230 + Math.sin(f / 8) * 12}) rotate(-6)`}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-200 - i * 10} ${-24 + i * 24} L ${-330 - i * 30} ${-24 + i * 24}`} stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
          ))}
          <Avion />
        </g>
      </Panel>
      <Sfx x={300} y={560} texto="¡FIUUU!" size={104} delay={24} rot={-8} color="white" />
      <Panel x={50} y={950} w={980} h={380} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={14} rot={1}>
        <Persona quien="papa" x={180} y={560} brazoD={tramo(f, 18, 30, 10, 70)} mirada={1} seed={1} />
        <g transform="translate(400 30)">
          <rect x={0} y={0} width={530} height={300} rx={20} fill="#251547" {...ln} />
          <rect x={18} y={18} width={494} height={250} rx={8} fill={K.crema} />
          <rect x={18} y={18} width={494} height={46} fill={K.morado} />
          <text x={40} y={52} fontFamily={F.sfx} fontSize={34} fill="white">
            COMPARA VUELOS
          </text>
          {[0, 1].map((r) => (
            <g key={r} transform={`translate(36 ${84 + r * 92}) scale(${pop(f, 12 + r * 10, 9)})`}>
              <rect x={0} y={0} width={458} height={74} rx={14} fill="white" stroke={INK} strokeWidth={4} />
              <g transform="translate(46 37) scale(0.18)">
                <Avion />
              </g>
              <rect x={96} y={18} width={180} height={14} rx={7} fill={K.lila} />
              <rect x={96} y={42} width={120} height={12} rx={6} fill={K.lavanda} />
              <rect x={318} y={20} width={110} height={34} rx={17} fill={r === 1 ? K.oroClaro : K.lavanda} stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <g transform={`translate(470 220) scale(${check})`}>
            <circle r={38} fill="#3FB86B" {...ln} />
            <path d="M -16 0 L -4 14 L 18 -12" fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform={`translate(${150 + lupa * 240} ${150 + Math.sin(lupa * 6) * 40})`}>
            <circle r={40} fill="rgba(255,255,255,0.35)" stroke={INK} strokeWidth={8} />
            <path d="M 28 28 L 64 64" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          </g>
        </g>
      </Panel>
    </AbsoluteFill>
  );
};

/* ---------- 3. CONTÁCTANOS ---------- */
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
        fontSize: 32,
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
const Contacto: React.FC = () => {
  const f = useCurrentFrame();
  const dots = [0, 1, 2].map((i) => Math.max(0, Math.sin((f - i * 4) / 3)) * 10);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={440} h={910} bg={K.lila} dots="rgba(91,44,145,0.14)" delay={2} rot={-1}>
        <Persona quien="mama" x={200} y={950} s={1.3} brazoD={tramo(f, 8, 20, 10, 55)} mano={<Celular s={1.2} brillo={f % 20 < 10 && f > 20} />} mirada={1} seed={2} />
        <Perro x={110} y={880} s={0.75} seed={3} />
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 25) % 75) / 75;
          return <Corazon key={i} x={300 + i * 30} y={420 - t * 260} s={0.8} fill={i === 1 ? K.oroClaro : '#FF5E8E'} />;
        })}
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
            <div style={{display: 'flex', flexDirection: 'column', gap: 18, padding: 18}}>
              <Mensaje d={16}>¡Hola! Queremos reservar</Mensaje>
              <Mensaje d={34}>Fechas del viaje</Mensaje>
              <Mensaje d={50}>Destino: Santa Marta</Mensaje>
              <Mensaje d={66}>Somos 3 huéspedes</Mensaje>
              <div
                style={{
                  alignSelf: 'flex-start',
                  background: 'white',
                  border: `4px solid ${INK}`,
                  borderRadius: 26,
                  padding: '14px 20px',
                  display: 'flex',
                  gap: 10,
                  opacity: f > 82 ? 1 : 0,
                }}
              >
                {dots.map((d, i) => (
                  <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: K.morado, transform: `translateY(${-d}px)`}} />
                ))}
              </div>
            </div>
          </div>
        }
      />
      <Sfx x={250} y={560} texto="¡PING!" size={104} delay={18} rot={-10} />
      <div
        style={{
          position: 'absolute',
          left: 790 - 155,
          top: 1185 - 155,
          width: 310,
          height: 310,
          borderRadius: '50%',
          border: `9px solid ${INK}`,
          boxShadow: `10px 10px 0 ${K.sombra}`,
          overflow: 'hidden',
          background: K.rosa,
          transform: `scale(${pop(f, 80, 8)})`,
        }}
      >
        <Rayos a={K.rosa} b="#F9B8D3" />
        <svg width={292} height={292} viewBox="-150 -540 300 300" style={{position: 'absolute', inset: 0}}>
          <Persona quien="claudia" x={0} y={0} telefono habla={f > 84} mirada={-1} seed={5} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. CONOCE NUESTRAS OPCIONES ---------- */
const Tarjeta: React.FC<{ciudad: string; arte: React.ReactNode; fondo: string}> = ({ciudad, arte, fondo}) => (
  <g>
    <rect x={-135} y={0} width={270} height={380} rx={22} fill="white" {...ln} />
    <rect x={-117} y={18} width={234} height={230} rx={12} fill={fondo} stroke={INK} strokeWidth={4} />
    {arte}
    <text x={0} y={310} textAnchor="middle" fontFamily={F.titulo} fontWeight={900} fontSize={ciudad.length > 7 ? 27 : 38} fill={K.morado}>
      {ciudad}
    </text>
    <rect x={-60} y={330} width={120} height={14} rx={7} fill={K.lavanda} />
  </g>
);
const Opciones: React.FC = () => {
  const f = useCurrentFrame();
  const lift = tramo(f, 60, 72);
  const cards = [
    {
      ciudad: 'Cartagena',
      fondo: '#FFB38A',
      arte: (
        <g>
          <rect x={-90} y={90} width={180} height={158} fill="#FFD966" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={70} width={180} height={24} fill="#FF7A59" stroke={INK} strokeWidth={4} />
          {[-55, 0, 55].map((x) => (
            <g key={x}>
              <rect x={x - 18} y={110} width={36} height={50} rx={18} fill={K.turquesa} stroke={INK} strokeWidth={4} />
              <path d={`M ${x - 26} 168 L ${x + 26} 168`} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <rect x={-22} y={190} width={44} height={58} rx={20} fill={K.morado} stroke={INK} strokeWidth={4} />
          <circle cx={-80} cy={52} r={22} fill="#FFF3A8" stroke={INK} strokeWidth={4} />
        </g>
      ),
    },
    {
      ciudad: 'Santa Marta',
      fondo: K.cielo,
      arte: (
        <g>
          <rect x={-117} y={196} width={234} height={52} fill={K.turquesa} />
          <path d="M -117 210 q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" fill="none" stroke="white" strokeWidth={5} />
          <rect x={-30} y={50} width={100} height={170} fill={K.lila} stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((r) => (
            <g key={r}>
              <rect x={-18} y={64 + r * 30} width={30} height={18} fill="#FFF3A8" stroke={INK} strokeWidth={3} />
              <rect x={28} y={64 + r * 30} width={30} height={18} fill="#FFF3A8" stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <path d="M -80 200 Q -86 140 -74 110" stroke="#8C5A24" strokeWidth={9} fill="none" />
          <path d="M -74 110 q -30 -4 -40 16 M -74 110 q 30 -6 40 14 M -74 110 q -10 -26 -32 -26 M -74 110 q 12 -26 34 -24" stroke="#3FB86B" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
      ),
    },
    {
      ciudad: 'Bogotá',
      fondo: '#BFE3C8',
      arte: (
        <g>
          <path d="M -117 170 L -60 70 L -20 130 L 30 50 L 117 170 Z" fill="#5FA36E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 18 70 L 30 50 L 44 72 Z" fill="white" />
          <rect x={-70} y={130} width={140} height={118} fill="#C0583A" stroke={INK} strokeWidth={4} />
          {[-40, 0, 40].map((x) => (
            <rect key={x} x={x - 13} y={150} width={26} height={34} fill="#FFF3A8" stroke={INK} strokeWidth={3} />
          ))}
          <rect x={-16} y={204} width={32} height={44} fill={K.morado} stroke={INK} strokeWidth={4} />
        </g>
      ),
    },
  ];
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg={K.morado} rayos={['#4B2A86', '#5B3699']} rayosC={['50%', '35%']} delay={0}>
        {cards.map((c, i) => {
          const p = pop(f, 8 + i * 8, 10);
          const mid = i === 1;
          return (
            <g
              key={c.ciudad}
              transform={`translate(${200 + i * 290} ${110 + (1 - p) * 700 - (mid ? lift * 40 : 0)}) rotate(${(i - 1) * 9 * (mid ? 1 : 1)}) scale(${mid ? 1 + lift * 0.08 : 1})`}
            >
              {mid && lift > 0 && <rect x={-150} y={-15} width={300} height={410} rx={30} fill="none" stroke={K.oroClaro} strokeWidth={12 * lift} />}
              <Tarjeta {...c} />
            </g>
          );
        })}
        <g transform={`translate(560 120) scale(${pop(f, 70, 6)})`}>
          <Corazon x={0} y={0} s={2} />
        </g>
        <Persona quien="papa" x={190} y={1070} brazoD={tramo(f, 30, 40, 10, 130)} seed={1} />
        <Persona quien="nina" x={480} y={1000} brazoI={140} brazoD={140} boca="abierta" seed={3} />
        <Persona quien="mama" x={770} y={1070} brazoI={tramo(f, 36, 46, 10, 120)} boca="o" seed={2} />
      </Panel>
      {['Disponibilidad', 'Alternativas', 'Tarifas'].map((t, i) => (
        <Globo key={t} x={[70, 600, 340][i]} y={[460, 470, 990][i]} w={[340, 340, 240][i]} delay={30 + i * 9} cola="no" bg={[K.oroClaro, K.rosa, 'white'][i]} size={38} center>
          {t}
        </Globo>
      ))}
      <Sfx x={860} y={1010} texto="¡ESTA!" size={100} delay={70} rot={12} />
    </AbsoluteFill>
  );
};

/* ---------- 5. ¡CONFIRMA TU RESERVA! ---------- */
const Confirma: React.FC = () => {
  const f = useCurrentFrame();
  const kx = interpolate(f, [8, 30], [-420, 0], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
  const turn = tramo(f, 34, 46);
  const open = tramo(f, 46, 54);
  const bar = tramo(f, 30, 58);
  const party = f > 50;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={470} bg={K.oroClaro} rayos={['#F4C542', '#FFD966']} rayosC={['62%', '50%']} delay={0}>
        <Persona quien="nina" x={150} y={560} s={1.15} brazoI={party ? 150 : 15} brazoD={party ? 150 : 15} boca={party ? 'abierta' : 'o'} salto={party ? Math.abs(Math.sin(f / 5)) * 20 : 0} seed={3} mirada={1} />
        <g transform="translate(620 250)">
          <path d={`M -70 ${-30 - open * 50} L -70 -110 Q -70 -190 0 -190 Q 70 -190 70 -110 L 70 -30`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
          <path d={`M -70 ${-30 - open * 50} L -70 -110 Q -70 -190 0 -190 Q 70 -190 70 -110 L 70 -30`} fill="none" stroke="#B9B0C9" strokeWidth={30} strokeLinecap="round" />
          <rect x={-120} y={-60} width={240} height={190} rx={30} fill={K.morado} {...ln} strokeWidth={8} />
          <circle cx={0} cy={20} r={22} fill={INK} />
          <path d="M -10 30 L -14 80 L 14 80 L 10 30 Z" fill={INK} />
          <g transform={`translate(${kx - 20} 40) rotate(${turn * 90} 20 0)`}>
            <path d="M 20 0 L -150 0" stroke={INK} strokeWidth={30} strokeLinecap="round" />
            <path d="M 20 0 L -150 0" stroke={K.oro} strokeWidth={18} strokeLinecap="round" />
            <path d="M -10 0 L -10 22 M -40 0 L -40 18" stroke={INK} strokeWidth={12} strokeLinecap="round" />
            <circle cx={-200} cy={0} r={58} fill={K.oro} {...ln} strokeWidth={8} />
            <circle cx={-200} cy={0} r={22} fill={K.oroClaro} {...ln} />
          </g>
        </g>
      </Panel>
      <Sfx x={860} y={520} texto="¡CLIC!" size={120} delay={48} rot={10} color="white" />
      <Panel x={50} y={920} w={980} h={410} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={12} rot={-1}>
        <Persona quien="mama" x={130} y={580} s={0.9} brazoD={tramo(f, 52, 62, 10, 150)} seed={2} boca="abierta" />
        <Persona quien="papa" x={330} y={580} s={0.9} brazoI={tramo(f, 52, 62, 10, 150)} seed={1} boca="abierta" />
        <g transform={`translate(230 60) scale(${pop(f, 62, 6)})`}>
          <Estrella r={50} r2={30} puntas={8} fill="white" stroke={6} />
        </g>
        <text x={470} y={90} fontFamily={F.sfx} fontSize={58} fill="white" stroke={INK} strokeWidth={8} paintOrder="stroke">
          SEPARA CON EL
        </text>
        <rect x={470} y={120} width={460} height={70} rx={35} fill="white" {...ln} />
        <rect x={478} y={128} width={Math.max(0, 444 * 0.2 * bar)} height={54} rx={27} fill={K.oroClaro} />
        <line x1={478 + 444 * 0.2} y1={112} x2={478 + 444 * 0.2} y2={198} stroke={INK} strokeWidth={5} strokeDasharray="8 8" />
        <text x={470} y={240} fontFamily={F.globo} fontWeight={700} fontSize={36} fill="white">
          del valor total de la reserva
        </text>
      </Panel>
      <Sfx x={720} y={1270} texto="20%" size={150} delay={56} rot={-6} />
    </AbsoluteFill>
  );
};

/* ---------- 6. RECIBE TU CONFIRMACIÓN ---------- */
const Correo: React.FC = () => {
  const f = useCurrentFrame();
  const p = pop(f, 4, 12);
  const open = tramo(f, 30, 40);
  const rise = tramo(f, 40, 58);
  const flap = (
    <path d="M -210 -140 L 0 20 L 210 -140 Z" fill="#E7DDFB" {...ln} transform={`translate(0 -140) scale(1 ${1 - 2 * open}) translate(0 140)`} />
  );
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg="#9F7AEA" rayos={['#9F7AEA', '#A98BEE']} rayosC={['50%', '38%']} delay={0}>
        <g transform={`translate(${490 + (1 - p) * 700} ${430 - (1 - p) * 500}) rotate(${(1 - p) * 25 - 3})`}>
          <rect x={-210} y={-140} width={420} height={280} rx={14} fill="#D8C8F8" {...ln} />
          {open >= 0.5 && flap}
          <g transform={`translate(0 ${-rise * 230})`}>
            <rect x={-170} y={-120} width={340} height={300} rx={10} fill="white" {...ln} />
            <circle cx={0} cy={-50} r={40} fill="#3FB86B" {...ln} />
            <path d="M -18 -50 L -4 -36 L 20 -64" fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <text x={0} y={34} textAnchor="middle" fontFamily={F.titulo} fontWeight={900} fontSize={40} fill={K.morado}>
              Tu reserva
            </text>
            {[60, 88].map((y, i) => (
              <rect key={y} x={-120} y={y} width={i ? 180 : 240} height={14} rx={7} fill={K.lavanda} />
            ))}
          </g>
          <path d="M -210 -140 L 0 30 L 210 -140 L 210 140 L -210 140 Z" fill="#E7DDFB" {...ln} />
          <path d="M -210 140 L -40 0 M 210 140 L 40 0" stroke={INK} strokeWidth={5} />
          {open < 0.5 && flap}
          <g transform={`translate(200 -130) scale(${pop(f, 36, 6)})`}>
            <circle r={36} fill="#FF4D6D" {...ln} />
            <text y={16} textAnchor="middle" fontFamily={F.sfx} fontSize={48} fill="white">
              1
            </text>
          </g>
        </g>
        <Persona quien="nina" x={170} y={900} s={1.2} brazoI={150} brazoD={150} boca="abierta" salto={f > 40 ? Math.abs(Math.sin(f / 5)) * 30 : 0} seed={3} />
        <Perro x={720} y={880} s={1} cara={-1} salto={f > 44 ? Math.abs(Math.sin(f / 6)) * 34 : 0} seed={2} />
        {[0, 1, 2, 3].map((i) => {
          const t = ((f + i * 20) % 80) / 80;
          return (
            <text key={i} x={[40, 130, 800, 880][i]} y={300 - t * 200} fontFamily={F.sfx} fontSize={60} fill="white" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={f > 40 ? 1 - t : 0}>
              @
            </text>
          );
        })}
      </Panel>
      <Sfx x={820} y={560} texto="¡DING!" size={120} delay={38} rot={10} />
    </AbsoluteFill>
  );
};

/* ---------- 7. PREPARAMOS TU LLEGADA ---------- */
const Llegada: React.FC = () => {
  const f = useCurrentFrame();
  const tear = tramo(f, 16, 36);
  const ring = f > 14 && f < 70 ? Math.sin(f * 1.8) * 9 : 0;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={470} h={420} bg={K.turquesa} dots="rgba(255,255,255,0.18)" delay={0} rot={-1}>
        <g transform="translate(226 210)">
          <rect x={-150} y={-150} width={300} height={310} rx={14} fill="white" {...ln} />
          <rect x={-150} y={-150} width={300} height={60} rx={14} fill={K.coral} {...ln} />
          <text x={0} y={10} textAnchor="middle" fontFamily={F.mano} fontSize={56} fill={K.morado}>
            1 día
          </text>
          <text x={0} y={72} textAnchor="middle" fontFamily={F.mano} fontSize={48} fill={K.morado}>
            antes
          </text>
          <g transform={`translate(${tear * 260} ${-tear * 200}) rotate(${tear * 40})`} opacity={1 - tear * 0.6}>
            <rect x={-150} y={-90} width={300} height={250} fill="#FFF3A8" {...ln} />
            <text x={0} y={50} textAnchor="middle" fontFamily={F.sfx} fontSize={140} fill={K.morado}>
              2
            </text>
          </g>
          {[-90, 0, 90].map((x) => (
            <rect key={x} x={x - 8} y={-166} width={16} height={34} rx={8} fill={K.oro} stroke={INK} strokeWidth={4} />
          ))}
        </g>
      </Panel>
      <Panel x={550} y={420} w={480} h={420} bg={K.rosa} rayos={['#F7A1C4', '#F9B8D3']} delay={8} rot={1.5}>
        <g transform={`translate(230 210) rotate(${ring})`}>
          <rect x={-80} y={-140} width={160} height={280} rx={28} fill={K.morado} {...ln} />
          <rect x={-62} y={-112} width={124} height={210} rx={10} fill={f % 16 < 8 && f > 14 ? '#FFE9A6' : K.lavanda} />
          <circle cx={0} cy={-20} r={40} fill={K.morado} stroke={INK} strokeWidth={4} />
          <path d="M -20 -20 L 0 -40 L 20 -20 M -14 -24 L -14 0 L 14 0 L 14 -24" fill="none" stroke={K.oro} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={0} cy={60} r={24} fill="#3FB86B" stroke={INK} strokeWidth={4} />
        </g>
        {f > 14 &&
          [-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${230 + sd * 120} 210)`}>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${sd * i * 22} ${-40 - i * 10} Q ${sd * (20 + i * 22)} 0 ${sd * i * 22} ${40 + i * 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
              ))}
            </g>
          ))}
      </Panel>
      <Sfx x={790} y={470} texto="¡RIIING!" size={92} delay={14} rot={8} />
      <Panel x={50} y={870} w={980} h={460} bg={K.lavanda} dots="rgba(91,44,145,0.12)" delay={18} rot={0.5}>
        {/* the phone line between them */}
        <path
          d="M 330 215 l 40 -30 l 30 40 l 40 -40 l 30 40 l 40 -40 l 30 40 l 40 -40 l 30 40 l 40 -30"
          fill="none"
          stroke={K.oro}
          strokeWidth={10}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - tramo(f, 24, 40)}
        />
        <Perro x={420} y={452} s={0.62} seed={1} />
        <Persona quien="mama" x={200} y={610} telefono habla={f > 66 && f < 90} mirada={1} seed={2} />
        <Persona quien="claudia" x={780} y={610} telefono habla={f > 36 && f < 66} mirada={-1} seed={5} />
      </Panel>
      <Globo x={360} y={884} w={420} delay={36} cola="der" colaX={10} size={31}>
        ¡Hola! Soy Claudia. Mañana es tu llegada, coordinemos los detalles.
      </Globo>
      <Globo x={68} y={884} w={250} delay={66} cola="izq" colaX={110} bg={K.oroClaro} size={38} center>
        ¡Perfecto!
      </Globo>
    </AbsoluteFill>
  );
};

/* ---------- 8. ¡LLEGÓ EL GRAN DÍA! ---------- */
const GranDia: React.FC = () => {
  const f = useCurrentFrame();
  const wx = interpolate(f, [0, 64], [-330, 0], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 2)});
  const walking = f < 62;
  const lit = Math.floor(interpolate(f, [58, 76], [0, 4], clamp));
  const open = tramo(f, 80, 92);
  const yay = f > 90;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg={`linear-gradient(${K.morado} 0%, #B57EDC 55%, #FFB38A 100%)`} delay={0}>
        <circle cx={440} cy={110} r={64} fill="#FFD966" stroke={INK} strokeWidth={6} />
        <Nube x={180} y={90 + Math.sin(f / 15) * 6} s={0.8} />
        {/* building */}
        <g>
          <rect x={560} y={130} width={390} height={760} fill={K.violeta} {...ln} strokeWidth={8} />
          <rect x={540} y={110} width={430} height={40} fill={K.morado} {...ln} />
          {Array.from({length: 12}, (_, i) => {
            const c = i % 3;
            const r = Math.floor(i / 3);
            const on = (i * 7 + Math.floor(f / 20)) % 5 !== 0;
            return <rect key={i} x={600 + c * 115} y={180 + r * 105} width={80} height={70} rx={6} fill={on ? '#FFD966' : K.morado} stroke={INK} strokeWidth={5} />;
          })}
          <rect x={620} y={600} width={250} height={48} rx={8} fill={INK} />
          <text x={745} y={636} textAnchor="middle" fontFamily={F.sfx} fontSize={36} fill={K.oroClaro}>
            SELF CHECK-IN
          </text>
          <rect x={640} y={660} width={200} height={230} fill="#FFE9A6" {...ln} />
          {open > 0 &&
            [0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M 740 880 L ${600 + i * 70} ${960}`} stroke="#FFE9A6" strokeWidth={16} opacity={0.5 * open} />
            ))}
          <g transform={`translate(640 660) scale(${1 - open * 0.8} 1)`}>
            <rect x={0} y={0} width={200} height={230} fill={K.logoFondo} {...ln} />
            <circle cx={170} cy={120} r={9} fill={K.oro} />
          </g>
          <rect x={860} y={720} width={60} height={100} rx={8} fill="#251547" stroke={INK} strokeWidth={5} />
          {Array.from({length: 6}, (_, i) => (
            <circle key={i} cx={878 + (i % 2) * 24} cy={740 + Math.floor(i / 2) * 22} r={7} fill={i < lit * 1.5 ? K.oroClaro : '#5B4A7A'} />
          ))}
          <circle cx={890} cy={806} r={7} fill={open > 0 ? '#3FB86B' : '#FF4D6D'} />
        </g>
        <rect x={0} y={880} width={980} height={30} fill={K.logoFondo} />
        {/* family walking in */}
        <Persona quien="papa" x={110 + wx} y={890} s={0.82} camina={walking} brazoD={yay ? 150 : 12} mano={yay ? undefined : <Maleta color={K.turquesa} />} seed={1} boca={yay ? 'abierta' : 'sonrisa'} />
        <Persona quien="mama" x={260 + wx} y={890} s={0.82} camina={walking} brazoD={12} brazoI={yay ? 150 : 12} mano={<Maleta color={K.coral} />} seed={2} boca={yay ? 'abierta' : 'sonrisa'} />
        <Persona quien="nina" x={390 + wx} y={890} s={0.85} camina={walking} brazoI={yay ? 150 : 15} brazoD={yay ? 150 : 15} salto={yay ? Math.abs(Math.sin(f / 5)) * 22 : 0} seed={3} />
        <Perro x={490 + wx} y={890} s={0.62} camina={walking} seed={2} />
        {/* step-by-step guide badges */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${110 + i * 120} ${250 + (i % 2) * 20}) scale(${pop(f, 20 + i * 10, 7)})`}>
            <circle r={44} fill="white" {...ln} />
            <text y={20} textAnchor="middle" fontFamily={F.sfx} fontSize={60} fill={K.morado}>
              {i + 1}
            </text>
          </g>
        ))}
        <path d="M 160 265 L 180 265 M 280 280 L 300 280" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={f > 40 ? 1 : 0} />
      </Panel>
      <Sfx x={830} y={1250} texto="¡BIP BIP!" size={80} delay={60} rot={-8} color="white" />
      <Sfx x={320} y={850} texto="¡BIENVENIDOS!" size={84} delay={90} rot={-6} />
    </AbsoluteFill>
  );
};

/* ---------- 9. ¡DISFRUTA TU ESTADÍA! ---------- */
const Disfruta: React.FC = () => {
  const f = useCurrentFrame();
  const ballT = (f % 40) / 40;
  const bx = 640 + Math.sin(ballT * Math.PI * 2) * 60;
  const by = 300 - Math.abs(Math.sin(ballT * Math.PI)) * 160;
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={620} bg={`linear-gradient(#C9B6F2, #F7A1C4)`} delay={0}>
        <g transform={`translate(800 120) rotate(${f})`}>
          <Estrella r={90} r2={66} puntas={12} fill="#FFD966" stroke={5} />
        </g>
        <circle cx={800} cy={120} r={52} fill="#FFC93C" stroke={INK} strokeWidth={5} />
        <rect x={0} y={330} width={980} height={110} fill={K.turquesa} />
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M ${-120 + ((f * 2 + i * 60) % 120)} ${360 + i * 40} q 30 -16 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`}
            fill="none"
            stroke="white"
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}
        <path d="M 0 420 Q 490 390 980 420 L 980 620 L 0 620 Z" fill="#F6D9A8" stroke={INK} strokeWidth={6} />
        {/* palm */}
        <g transform="translate(90 560)">
          <path d="M 0 0 Q -10 -200 30 -360" stroke="#8C5A24" strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d="M 0 0 Q -10 -200 30 -360" stroke={INK} strokeWidth={4} fill="none" opacity={0.4} strokeDasharray="10 26" />
          <g transform={`translate(30 -360) rotate(${Math.sin(f / 14) * 6})`}>
            {[-160, -110, -60, -10, 40].map((a) => (
              <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 70 -30 140 10 Q 70 -6 0 0 Z" fill="#3FB86B" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            ))}
          </g>
        </g>
        {/* umbrella */}
        <g transform="translate(900 560)">
          <path d="M 0 0 L -20 -250" stroke={INK} strokeWidth={8} />
          <path d="M -150 -230 Q -20 -360 110 -270 Z" fill={K.morado} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -105 -260 Q -60 -330 -20 -305 L -20 -250 Z M 0 -306 Q 50 -320 70 -285 L -20 -250 Z" fill="white" opacity={0.9} />
        </g>
        <Persona ropa="destino" quien="papa" x={300} y={760} s={0.9} gafas brazoD={120 + Math.sin(f / 6) * 20} seed={1} />
        <Persona ropa="destino" quien="mama" x={460} y={760} s={0.9} gafas brazoI={20} brazoD={15} seed={2} />
        <Persona ropa="destino" quien="nina" x={600} y={640} s={0.95} brazoI={140} brazoD={140} boca="abierta" seed={3} />
        <Perro x={780} y={600} s={0.75} cara={-1} salto={Math.abs(Math.sin(ballT * Math.PI)) * 50} seed={1} />
        <g transform={`translate(${bx} ${by}) rotate(${f * 8})`}>
          <circle r={34} fill="white" {...ln} />
          <path d="M -34 0 A 34 34 0 0 1 0 -34 L 0 0 Z" fill={K.coral} />
          <path d="M 34 0 A 34 34 0 0 1 0 34 L 0 0 Z" fill={K.oroClaro} />
          <circle r={34} fill="none" {...ln} />
        </g>
      </Panel>
      <Panel x={50} y={1070} w={980} h={260} bg={K.violeta} dots="rgba(255,255,255,0.1)" delay={14} rot={-0.8} />
      <Globo x={90} y={1100} w={600} delay={26} cola="no" size={36}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <ClaudiaCara size={70} />
          <span>¿Necesitas algo? ¡Aquí estamos!</span>
        </div>
      </Globo>
      <Globo x={660} y={1220} w={300} delay={50} cola="no" bg={K.lavanda} size={38} center>
        ¡Gracias!
      </Globo>
      <svg width={200} height={200} style={{position: 'absolute', left: 820, top: 1060}}>
        <g transform={`translate(100 100) scale(${pop(f, 60, 6) * (1 + Math.sin(f / 4) * 0.08)})`}>
          <Corazon x={0} y={0} s={1.7} fill={K.oroClaro} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- 10. ¡ESTAMOS PARA AYUDARTE! ---------- */
const Ayuda: React.FC = () => {
  const f = useCurrentFrame();
  const wave = (k: number) => 125 + Math.sin((f + k * 8) / 4.5) * 28;
  const btn = pop(f, 30, 8) * (1 + Math.sin(f / 6) * 0.025);
  return (
    <AbsoluteFill>
      <Panel x={50} y={420} w={980} h={910} bg={K.morado} rayos={['#5B2C91', '#6B3FA0']} rayosC={['50%', '80%']} delay={0}>
        <circle cx={490} cy={830} r={330} fill={K.oro} stroke={INK} strokeWidth={8} />
        <Persona ropa="destino" quien="papa" x={220} y={1000} brazoI={wave(0)} seed={1} boca="abierta" />
        <Persona ropa="destino" quien="mama" x={420} y={1000} brazoI={wave(1)} brazoD={20} seed={2} boca="abierta" />
        <Persona ropa="destino" quien="nina" x={600} y={960} brazoI={wave(2)} brazoD={wave(3)} seed={3} boca="abierta" salto={Math.abs(Math.sin(f / 6)) * 18} />
        <Perro x={800} y={900} s={0.85} cara={-1} salto={Math.abs(Math.sin(f / 7)) * 24} seed={2} />
      </Panel>
      <Globo x={100} y={450} w={880} delay={8} cola="izq" colaX={330} size={54} center>
        ¿Tienes dudas o quieres realizar una reserva?
      </Globo>
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 760,
          transform: `translate(-50%,-50%) scale(${btn}) rotate(-2deg)`,
          background: K.oroClaro,
          border: `8px solid ${INK}`,
          borderRadius: 60,
          padding: '18px 44px',
          boxShadow: `10px 10px 0 ${K.sombra}`,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{fontFamily: F.titulo, fontWeight: 900, fontSize: 52, color: '#251547'}}>Escríbenos por WhatsApp</div>
        <div style={{fontFamily: F.sfx, fontSize: 64, color: K.morado, letterSpacing: 2}}>+57 304 673 6241</div>
      </div>
      <Sfx x={900} y={950} texto="¡HOLA!" size={96} delay={20} rot={10} color="white" />
    </AbsoluteFill>
  );
};

/* ---------- CIERRE ---------- */
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const l = pop(f, 2, 10);
  const a = pop(f, 12, 10);
  const b = pop(f, 22, 9);
  const c = pop(f, 32, 10);
  return (
    <AbsoluteFill style={{background: K.logoFondo}}>
      <div style={{position: 'absolute', inset: 0, ...puntos('rgba(255,255,255,0.05)', 30)}} />
      <Img
        src={staticFile('img/logo.jpeg')}
        style={{position: 'absolute', left: 540 - 190, top: 120, width: 380, height: 273, borderRadius: 30, transform: `scale(${l})`}}
      />
      <div style={{position: 'absolute', top: 405, width: '100%', textAlign: 'center', transform: `translateY(${(1 - a) * 60}px)`, opacity: a}}>
        <div style={{fontFamily: F.globo, fontWeight: 700, fontSize: 40, color: '#E0C585'}}>Tu anfitriona</div>
        <div style={{fontFamily: F.titulo, fontWeight: 900, fontSize: 84, color: 'white', textShadow: `6px 6px 0 ${INK}`}}>Claudia Moreno</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 615,
          transform: `translate(-50%,-50%) scale(${b}) rotate(-2deg)`,
          background: K.oroClaro,
          border: `7px solid ${INK}`,
          borderRadius: 50,
          padding: '10px 40px',
          boxShadow: `8px 8px 0 ${K.sombra}`,
          fontFamily: F.sfx,
          fontSize: 62,
          color: '#251547',
          whiteSpace: 'nowrap',
          letterSpacing: 2,
        }}
      >
        WhatsApp +57 304 673 6241
      </div>
      <div style={{position: 'absolute', top: 678, width: '100%', textAlign: 'center', fontFamily: F.titulo, fontWeight: 700, fontSize: 52, color: 'white', opacity: b}}>
        77rentals.com
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          width: 920,
          top: 765,
          background: '#F1EEF6',
          border: `8px solid ${INK}`,
          borderRadius: 14,
          boxShadow: `12px 12px 0 ${K.sombra}`,
          padding: '26px 34px',
          transform: `scale(${c}) rotate(1deg)`,
          textAlign: 'center',
        }}
      >
        <div style={{fontFamily: F.titulo, fontWeight: 900, fontSize: 60, color: K.pagina}}>No improvisamos.</div>
        <div style={{fontFamily: F.globo, fontWeight: 700, fontSize: 38, color: '#251547', lineHeight: 1.2, marginTop: 8}}>
          Contamos con más de 11 años de experiencia en hospitalidad y rentas cortas a nivel nacional.
        </div>
      </div>
      <div style={{position: 'absolute', top: 1034, width: '100%', textAlign: 'center', fontFamily: F.globo, fontWeight: 700, fontSize: 40, color: '#E0C585', opacity: pop(f, 44, 12)}}>
        Encuéntranos en
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1092,
          left: 90,
          width: 900,
          background: 'white',
          border: `7px solid ${INK}`,
          borderRadius: 30,
          boxShadow: `10px 10px 0 ${K.sombra}`,
          padding: '30px 34px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '26px 30px',
          alignItems: 'center',
          justifyItems: 'center',
          transform: `scale(${pop(f, 46, 11)}) rotate(-0.6deg)`,
        }}
      >
        {(
          [
            ['airbnb', 62],
            ['booking', 40],
            ['despegar', 74],
            ['vrbo', 48],
            ['hotels', 40],
            ['tripadvisor', 46],
          ] as const
        ).map(([n, h], i) => (
          <Img
            key={n}
            src={staticFile(`img/plataformas/${n}.svg`)}
            style={{height: h, maxWidth: 240, objectFit: 'contain', transform: `scale(${pop(f, 52 + i * 4, 9)})`}}
          />
        ))}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform={`translate(0 ${(1 - pop(f, 40, 10)) * 300})`}>
          <Perro x={930} y={771} s={0.5} cara={-1} seed={4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** min = shortest the scene may last (frames). portada/cierre have no "PASO" header. */
export const ESCENAS_COMIC: Record<string, {comp: React.FC; min: number; sinCabecera?: boolean}> = {
  portada: {comp: Portada, min: 120, sinCabecera: true},
  planea: {comp: Planea, min: 120},
  vuelos: {comp: Vuelos, min: 130},
  contacto: {comp: Contacto, min: 130},
  opciones: {comp: Opciones, min: 130},
  confirma: {comp: Confirma, min: 130},
  correo: {comp: Correo, min: 120},
  llegada: {comp: Llegada, min: 130},
  granDia: {comp: GranDia, min: 150},
  disfruta: {comp: Disfruta, min: 130},
  ayuda: {comp: Ayuda, min: 130},
  cierre: {comp: Cierre, min: 210, sinCabecera: true},
  /* "Un regalo para papá y mamá" (Faisuly) */
  ...ESCENAS_REGALO,
};
