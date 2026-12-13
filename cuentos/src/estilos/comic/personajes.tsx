/* ESTILO CÓMIC: the family (mamá, papá, niña) and their medium dog, drawn with thick comic ink.
   Everyone is drawn standing with the feet at (0,0); scenes place them with x, y and s (scale). */
import React from 'react';
import {staticFile, useCurrentFrame} from 'remotion';

export const INK = '#1B1235';
export const ln = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** claudia = the host: blonde curly hair, dressed in white with the 77Rentals logo on her blouse */
export type Quien = 'mama' | 'papa' | 'nina' | 'claudia' | 'abuela' | 'abuelo' | 'faisuly' | 'esposo';
/* every character is drawn from one of four body types */
type Base = 'mama' | 'papa' | 'nina' | 'claudia';
const BASE: Record<Quien, Base> = {mama: 'mama', papa: 'papa', nina: 'nina', claudia: 'claudia', abuela: 'mama', abuelo: 'papa', faisuly: 'mama', esposo: 'papa'};
const CANAS = '#E4E0EA';
/* height of each character relative to the others (Faisuly is a bit shorter than her husband) */
const ALTURA: Partial<Record<Quien, number>> = {faisuly: 0.92, esposo: 1.05};

type Look = {skin: string; hair: string; top: string; bottom: string; shoes: string};
const PIEL = {mama: '#E6B595', papa: '#D69F7B', nina: '#E2AE8C', claudia: '#F0C6A8', abuela: '#D9A684', abuelo: '#C98F6B', faisuly: '#E4B08E', esposo: '#D7A07C'};
const CLAUDIA: Look = {skin: PIEL.claudia, hair: '#F2CF6E', top: '#FFFFFF', bottom: '#FFFFFF', shoes: '#CBA54D'};
/* travel clothes (default) */
const LOOK: Record<Quien, Look> = {
  mama: {skin: PIEL.mama, hair: '#3A2218', top: '#B04FD8', bottom: '#B04FD8', shoes: '#CBA54D'},
  papa: {skin: PIEL.papa, hair: '#1E1410', top: '#2FA39A', bottom: '#2E2A5A', shoes: '#4A2E1F'},
  nina: {skin: PIEL.nina, hair: '#2A1A14', top: '#FF6FA5', bottom: '#5B2C91', shoes: '#FFFFFF'},
  claudia: CLAUDIA,
  /* the parents from the coffee region: grey hair, she with an apron, he with an aguadeño hat and carriel */
  abuela: {skin: PIEL.abuela, hair: CANAS, top: '#7B4FC4', bottom: '#7B4FC4', shoes: '#4A2E1F'},
  abuelo: {skin: PIEL.abuelo, hair: CANAS, top: '#FFFFFF', bottom: '#3A3550', shoes: '#4A2E1F'},
  faisuly: {skin: PIEL.faisuly, hair: '#3B2216', top: '#F4C542', bottom: '#F4C542', shoes: '#5B2C91'},
  esposo: {skin: PIEL.esposo, hair: '#1E1410', top: '#FF7A59', bottom: '#2E2A5A', shoes: '#2A1A14'},
};
/* vacation clothes, once they are at the destination */
const LOOK_DESTINO: Record<Quien, Look> = {
  mama: {skin: PIEL.mama, hair: '#3A2218', top: '#FF7A59', bottom: '#FF7A59', shoes: '#FFD966'},
  papa: {skin: PIEL.papa, hair: '#1E1410', top: '#FFF6E0', bottom: '#E0C585', shoes: '#8C5A24'},
  nina: {skin: PIEL.nina, hair: '#2A1A14', top: '#3FB8AF', bottom: '#3FB8AF', shoes: '#FF6FA5'},
  claudia: CLAUDIA,
  abuela: {skin: PIEL.abuela, hair: CANAS, top: '#F7A1C4', bottom: '#F7A1C4', shoes: '#FFD966'},
  abuelo: {skin: PIEL.abuelo, hair: CANAS, top: '#FFF6E0', bottom: '#E0C585', shoes: '#8C5A24'},
  faisuly: {skin: PIEL.faisuly, hair: '#3B2216', top: '#C9B6F2', bottom: '#C9B6F2', shoes: '#FF7A59'},
  esposo: {skin: PIEL.esposo, hair: '#1E1410', top: '#3FB8AF', bottom: '#F4E3B5', shoes: '#8C5A24'},
};

const DIM = {
  adulto: {leg: 175, torso: 165, head: 52, arm: 150, sw: 112, hw: 96, lw: 34, aw: 28},
  nina: {leg: 105, torso: 112, head: 50, arm: 100, sw: 80, hw: 70, lw: 26, aw: 22},
};

export type PersonaProps = {
  quien: Quien;
  x: number;
  y: number;
  s?: number;
  /** arm raised outward, in degrees: 0 hanging down, 90 straight out, 160 up high */
  brazoI?: number;
  brazoD?: number;
  camina?: boolean;
  salto?: number;
  boca?: 'sonrisa' | 'abierta' | 'o';
  gafas?: boolean;
  mirada?: number;
  /** something held in the right hand (drawn upright at the hand) */
  mano?: React.ReactNode;
  manoI?: React.ReactNode;
  /** blink offset so the family doesn't blink at once */
  seed?: number;
  /** 'viaje' = travel clothes (default), 'destino' = vacation clothes with hats */
  ropa?: 'viaje' | 'destino';
  /** talking on the phone: right arm bent, phone at the ear */
  telefono?: boolean;
  /** mouth moves as if talking */
  habla?: boolean;
  /** abuela / abuelo when they were young (dark hair), for memories */
  joven?: boolean;
};

export const Persona: React.FC<PersonaProps> = ({quien, x, y, s = 1, brazoI = 8, brazoD = 8, camina, salto = 0, boca = 'sonrisa', gafas, mirada = 0, mano, manoI, seed = 0, ropa = 'viaje', telefono, habla, joven}) => {
  const f = useCurrentFrame();
  const dest = ropa === 'destino';
  const L0 = (dest ? LOOK_DESTINO : LOOK)[quien];
  const L = joven && (quien === 'abuela' || quien === 'abuelo') ? {...L0, hair: '#2E1E16'} : L0;
  const b = BASE[quien];
  const vestido = b === 'mama' || (b === 'nina' && dest);
  const shorts = (b === 'nina' && !dest) || (b === 'papa' && dest);
  const D = b === 'nina' ? DIM.nina : DIM.adulto;
  const R = D.head;
  const hipY = -D.leg;
  const shY = hipY - D.torso;
  const hy = shY - 18 - R;
  const ph = f * 0.33;
  const sw = camina ? Math.sin(ph) * 22 : 0;
  const bob = camina ? -Math.abs(Math.sin(ph)) * 7 : Math.sin((f + seed * 13) / 14) * 2;
  const armSwing = camina ? Math.sin(ph) * 14 : 0;
  const blink = (f + seed * 29) % 88 < 4;
  const clipId = 'logo' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  if (habla) boca = Math.floor((f + seed * 3) / 4) % 3 === 0 ? 'sonrisa' : 'abierta';

  const leg = (side: number, ang: number) => (
    <g transform={`translate(${side * D.hw * 0.27} ${hipY}) rotate(${ang})`}>
      <rect x={-D.lw / 2} y={-6} width={D.lw} height={D.leg + 6} rx={D.lw / 2} fill={(b === 'papa' && !dest) || b === 'claudia' ? L.bottom : L.skin} {...ln} />
      {shorts && <rect x={-D.lw / 2 - 3} y={-8} width={D.lw + 6} height={D.leg * 0.42} rx={8} fill={L.bottom} {...ln} />}
      <ellipse cx={side * 8} cy={D.leg} rx={D.lw * 0.85} ry={D.lw * 0.45} fill={L.shoes} {...ln} />
    </g>
  );

  const arm = (side: number, a: number, prop?: React.ReactNode) => {
    const rot = side > 0 ? -a : a;
    return (
      <g transform={`translate(${side * (D.sw / 2 - 6)} ${shY + 14}) rotate(${rot})`}>
        <rect x={-D.aw / 2} y={0} width={D.aw} height={D.arm} rx={D.aw / 2} fill={L.skin} {...ln} />
        <rect x={-D.aw / 2 - 4} y={-8} width={D.aw + 8} height={D.arm * 0.36} rx={10} fill={L.top} {...ln} />
        <circle cx={0} cy={D.arm} r={D.aw * 0.62} fill={L.skin} {...ln} />
        {prop && <g transform={`translate(0 ${D.arm}) rotate(${-rot})`}>{prop}</g>}
      </g>
    );
  };

  const torso =
    vestido ? (
      <path
        d={`M ${-D.sw / 2} ${shY + 14} Q ${-D.sw / 2} ${shY} ${-D.sw / 2 + 16} ${shY} L ${D.sw / 2 - 16} ${shY} Q ${D.sw / 2} ${shY} ${D.sw / 2} ${shY + 14}
            L ${D.hw * 0.42} ${hipY - 30} L ${D.hw * 0.85} ${hipY + 70} Q 0 ${hipY + 84} ${-D.hw * 0.85} ${hipY + 70} L ${-D.hw * 0.42} ${hipY - 30} Z`}
        fill={L.top}
        {...ln}
      />
    ) : (
      <path
        d={`M ${-D.sw / 2} ${shY + 14} Q ${-D.sw / 2} ${shY} ${-D.sw / 2 + 16} ${shY} L ${D.sw / 2 - 16} ${shY} Q ${D.sw / 2} ${shY} ${D.sw / 2} ${shY + 14}
            L ${D.hw / 2 + 2} ${hipY + 8} L ${-D.hw / 2 - 2} ${hipY + 8} Z`}
        fill={L.top}
        {...ln}
      />
    );

  return (
    <g transform={`translate(${x} ${y - salto}) scale(${s * (ALTURA[quien] ?? 1)})`}>
      <g transform={`translate(0 ${bob})`}>
        {/* hair behind the head */}
        {quien === 'abuela' && dest && <circle cx={0} cy={hy - R * 1.02} r={R * 0.45} fill={L.hair} {...ln} />}
        {b === 'mama' && quien !== 'abuela' && (
          <path
            d={`M ${-R * 1.05} ${hy - R * 0.3} Q ${-R * 1.35} ${hy + R * 1.5} ${-R * 0.55} ${hy + R * 1.7} L ${R * 0.55} ${hy + R * 1.7} Q ${R * 1.35} ${hy + R * 1.5} ${R * 1.05} ${hy - R * 0.3} Q 0 ${hy - R * 1.6} ${-R * 1.05} ${hy - R * 0.3} Z`}
            fill={L.hair}
            {...ln}
          />
        )}
        {b === 'claudia' && (
          <g>
            {[...Array.from({length: 13}, (_, k) => {
              const a = ((-200 + k * 18.3) * Math.PI) / 180;
              return [Math.cos(a) * R * 1.02, hy + Math.sin(a) * R * 1.02, R * 0.44];
            }),
              ...[-1, 1].flatMap((sd) => [
                [sd * R * 1.12, hy + R * 0.55, R * 0.42],
                [sd * R * 1.05, hy + R * 1.05, R * 0.4],
                [sd * R * 0.82, hy + R * 1.45, R * 0.36],
              ]),
            ].map(([cx, cy, rr], k) => (
              <circle key={k} cx={cx} cy={cy} r={rr} fill={L.hair} stroke={INK} strokeWidth={5} />
            ))}
          </g>
        )}
        {b === 'nina' && (
          <>
            <circle cx={-R * 0.98} cy={hy - R * 0.62} r={R * 0.52} fill={L.hair} {...ln} />
            <circle cx={R * 0.98} cy={hy - R * 0.62} r={R * 0.52} fill={L.hair} {...ln} />
            <circle cx={-R * 0.62} cy={hy - R * 0.45} r={R * 0.14} fill="#CBA54D" stroke={INK} strokeWidth={4} />
            <circle cx={R * 0.62} cy={hy - R * 0.45} r={R * 0.14} fill="#CBA54D" stroke={INK} strokeWidth={4} />
          </>
        )}
        {leg(-1, camina ? sw : 3)}
        {leg(1, camina ? -sw : -3)}
        {!vestido && <rect x={-D.hw / 2 - 2} y={hipY - 14} width={D.hw + 4} height={b === 'nina' ? 34 : 40} rx={10} fill={L.bottom} {...ln} />}
        {torso}
        {/* shirt details */}
        {b === 'papa' && dest && (
          <>
            {[[-30, 60], [26, 100], [-20, 130], [30, 40]].map(([fx, fy], k) => (
              <circle key={k} cx={fx} cy={shY + fy} r={9} fill={k % 2 ? '#FF7A59' : '#3FB8AF'} stroke={INK} strokeWidth={3} />
            ))}
          </>
        )}
        {b === 'papa' && (
          <>
            <path d={`M -16 ${shY + 2} L 0 ${shY + 26} L 16 ${shY + 2}`} fill="none" {...ln} strokeWidth={5} />
            {[50, 85, 120].map((d) => <circle key={d} cx={0} cy={shY + d} r={4} fill={INK} />)}
          </>
        )}
        {b === 'mama' && <path d={`M -24 ${shY + 4} Q 0 ${shY + 34} 24 ${shY + 4}`} fill="none" stroke="#CBA54D" strokeWidth={6} />}
        {b === 'nina' && dest && (
          <g transform={`translate(0 ${shY + 50})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={Math.sin((a * Math.PI) / 180) * 12} r={9} fill="white" stroke={INK} strokeWidth={3} />
            ))}
            <circle r={7} fill="#FFD966" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {b === 'nina' && !dest && (
          <path
            d={`M 0 ${shY + 30} l 9 18 l 20 3 l -15 14 l 4 20 l -18 -10 l -18 10 l 4 -20 l -15 -14 l 20 -3 Z`}
            fill="#FFD966"
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        )}
        {quien === 'abuelo' && !dest && (
          <>
            <path d={`M ${D.sw / 2 - 14} ${shY + 6} L ${-D.hw * 0.45} ${hipY - 14}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <path d={`M ${D.sw / 2 - 14} ${shY + 6} L ${-D.hw * 0.45} ${hipY - 14}`} stroke="#8C5A24" strokeWidth={7} strokeLinecap="round" />
            <rect x={-D.hw * 0.45 - 30} y={hipY - 22} width={50} height={46} rx={8} fill="#8C5A24" {...ln} strokeWidth={4} />
            <path d={`M ${-D.hw * 0.45 - 30} ${hipY - 14} Q ${-D.hw * 0.45 - 5} ${hipY + 8} ${-D.hw * 0.45 + 20} ${hipY - 14}`} fill="#5E3A17" stroke={INK} strokeWidth={4} />
          </>
        )}
        {arm(-1, brazoI + armSwing, manoI)}
        {!telefono && arm(1, brazoD - armSwing, mano)}
        {/* neck and head */}
        <rect x={-R * 0.26} y={hy + R * 0.6} width={R * 0.52} height={shY - hy - R * 0.5} fill={L.skin} {...ln} />
        <circle cx={-R} cy={hy + 4} r={R * 0.2} fill={L.skin} {...ln} />
        <circle cx={R} cy={hy + 4} r={R * 0.2} fill={L.skin} {...ln} />
        <circle cx={0} cy={hy} r={R} fill={L.skin} {...ln} />
        {b === 'mama' && (
          <>
            <path
              d={`M ${-R} ${hy - R * 0.05} Q ${-R * 1.05} ${hy - R * 1.15} 0 ${hy - R * 1.08} Q ${R * 1.05} ${hy - R * 1.08} ${R} ${hy - R * 0.1} Q ${R * 0.6} ${hy - R * 0.65} ${-R * 0.05} ${hy - R * 0.55} Q ${-R * 0.6} ${hy - R * 0.45} ${-R} ${hy - R * 0.05} Z`}
              fill={L.hair}
              {...ln}
            />
            <circle cx={-R * 1.0} cy={hy + R * 0.38} r={R * 0.13} fill="#CBA54D" stroke={INK} strokeWidth={4} />
            <circle cx={R * 1.0} cy={hy + R * 0.38} r={R * 0.13} fill="#CBA54D" stroke={INK} strokeWidth={4} />
          </>
        )}
        {b === 'papa' && (
          <>
            <path
              d={`M ${-R * 0.98} ${hy - R * 0.12} Q ${-R * 1.08} ${hy - R * 1.15} 0 ${hy - R * 1.1} Q ${R * 1.08} ${hy - R * 1.15} ${R * 0.98} ${hy - R * 0.12} Q ${R * 0.85} ${hy - R * 0.6} ${R * 0.2} ${hy - R * 0.6} Q ${-R * 0.6} ${hy - R * 0.62} ${-R * 0.98} ${hy - R * 0.12} Z`}
              fill={L.hair}
              {...ln}
            />
            {quien === 'papa' && <path
              d={`M ${-R * 0.95} ${hy + R * 0.1} Q ${-R * 0.85} ${hy + R * 1.18} 0 ${hy + R * 1.14} Q ${R * 0.85} ${hy + R * 1.18} ${R * 0.95} ${hy + R * 0.1} Q ${R * 0.6} ${hy + R * 0.72} 0 ${hy + R * 0.7} Q ${-R * 0.6} ${hy + R * 0.72} ${-R * 0.95} ${hy + R * 0.1} Z`}
              fill={L.hair}
              {...ln}
              strokeWidth={4}
            />}
          </>
        )}
        {b === 'nina' && (
          <path
            d={`M ${-R} ${hy - R * 0.1} Q ${-R * 1.02} ${hy - R * 1.12} 0 ${hy - R * 1.06} Q ${R * 1.02} ${hy - R * 1.12} ${R} ${hy - R * 0.1} Q ${R * 0.7} ${hy - R * 0.55} ${R * 0.1} ${hy - R * 0.62} L 0 ${hy - R * 0.4} L ${-R * 0.1} ${hy - R * 0.62} Q ${-R * 0.7} ${hy - R * 0.55} ${-R} ${hy - R * 0.1} Z`}
            fill={L.hair}
            {...ln}
          />
        )}
        {dest && b === 'mama' && (
          <g transform={`translate(0 ${hy - R * 0.72}) rotate(-6)`}>
            <ellipse cx={0} cy={0} rx={R * 1.9} ry={R * 0.38} fill="#FFF1CF" {...ln} />
            <path d={`M ${-R * 0.95} 0 Q ${-R * 0.9} ${-R * 1.05} 0 ${-R * 1.05} Q ${R * 0.9} ${-R * 1.05} ${R * 0.95} 0 Z`} fill="#FFF1CF" {...ln} />
            <path d={`M ${-R * 0.93} ${-R * 0.22} Q 0 ${-R * 0.05} ${R * 0.93} ${-R * 0.22}`} stroke="#B04FD8" strokeWidth={R * 0.2} fill="none" />
          </g>
        )}
        {quien === 'abuela' && !dest && (
          /* straw work hat for the sun in the field, tied under the chin */
          <g>
            <path d={`M ${-R * 0.9} ${hy - R * 0.5} Q ${-R * 1.0} ${hy + R * 0.7} ${-R * 0.35} ${hy + R * 0.95} M ${R * 0.9} ${hy - R * 0.5} Q ${R * 1.0} ${hy + R * 0.7} ${R * 0.35} ${hy + R * 0.95}`} fill="none" stroke="#8C5A24" strokeWidth={4} />
            <g transform={`translate(0 ${hy - R * 0.62}) rotate(4)`}>
              <ellipse cx={0} cy={0} rx={R * 1.95} ry={R * 0.4} fill="#E8C878" {...ln} />
              <path d={`M ${-R * 0.92} 0 Q ${-R * 0.88} ${-R * 1.0} 0 ${-R * 1.0} Q ${R * 0.88} ${-R * 1.0} ${R * 0.92} 0 Z`} fill="#E8C878" {...ln} />
              <path d={`M ${-R * 1.6} ${R * 0.05} Q 0 ${R * 0.3} ${R * 1.6} ${R * 0.05}`} fill="none" stroke="#C9A24E" strokeWidth={4} />
              <path d={`M ${-R * 0.9} ${-R * 0.22} Q 0 ${-R * 0.05} ${R * 0.9} ${-R * 0.22}`} stroke="#5B2C91" strokeWidth={R * 0.2} fill="none" />
            </g>
          </g>
        )}
        {quien === 'abuelo' && (
          <g transform={`translate(0 ${hy - R * 0.74}) rotate(-3)`}>
            <ellipse cx={0} cy={0} rx={R * 1.75} ry={R * 0.34} fill="#F4EFE2" {...ln} />
            <path d={`M ${-R * 0.88} 0 L ${-R * 0.78} ${-R * 0.86} Q 0 ${-R * 1.12} ${R * 0.78} ${-R * 0.86} L ${R * 0.88} 0 Z`} fill="#F4EFE2" {...ln} />
            <path d={`M 0 ${-R * 1.0} L 0 ${-R * 0.55}`} stroke={INK} strokeWidth={4} opacity={0.5} />
            <rect x={-R * 0.86} y={-R * 0.34} width={R * 1.72} height={R * 0.24} fill={INK} />
          </g>
        )}
        {quien === 'faisuly' && (
          <g transform={`translate(${R * 0.72} ${hy - R * 0.72})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 11} cy={Math.sin((a * Math.PI) / 180) * 11} r={9} fill="#FF7A59" stroke={INK} strokeWidth={3} />
            ))}
            <circle r={7} fill="#FFD966" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {dest && b === 'papa' && quien !== 'abuelo' && (
          <g transform={`translate(0 ${hy - R * 0.78}) rotate(4)`}>
            <ellipse cx={0} cy={0} rx={R * 1.45} ry={R * 0.3} fill="#E8C878" {...ln} />
            <path d={`M ${-R * 0.85} 0 L ${-R * 0.75} ${-R * 0.8} Q 0 ${-R * 1.0} ${R * 0.75} ${-R * 0.8} L ${R * 0.85} 0 Z`} fill="#E8C878" {...ln} />
            <rect x={-R * 0.82} y={-R * 0.3} width={R * 1.64} height={R * 0.22} fill="#5B2C91" />
          </g>
        )}
        {b === 'claudia' && (
          <>
            {[-0.62, -0.3, 0.02, 0.34, 0.64].map((cx, k) => (
              <circle key={k} cx={cx * R} cy={hy - R * (0.72 + (k % 2) * 0.1)} r={R * 0.3} fill={L.hair} stroke={INK} strokeWidth={4.5} />
            ))}
            <path d={`M ${-R * 0.5} ${hy - R * 0.98} q ${R * 0.12} ${-R * 0.1} ${R * 0.24} 0 M ${R * 0.2} ${hy - R * 0.95} q ${R * 0.12} ${-R * 0.1} ${R * 0.24} 0`} stroke="#FFF0B8" strokeWidth={4} fill="none" strokeLinecap="round" />
            <circle cx={-R * 1.0} cy={hy + R * 0.38} r={R * 0.12} fill="#CBA54D" stroke={INK} strokeWidth={4} />
            <circle cx={R * 1.0} cy={hy + R * 0.38} r={R * 0.12} fill="#CBA54D" stroke={INK} strokeWidth={4} />
            <defs>
              <clipPath id={clipId}>
                <rect x={-28} y={shY + 30} width={56} height={40} rx={8} />
              </clipPath>
            </defs>
            <image href={staticFile('img/logo.jpeg')} x={-28} y={shY + 30} width={56} height={40} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} />
            <rect x={-28} y={shY + 30} width={56} height={40} rx={8} fill="none" stroke={INK} strokeWidth={3} />
          </>
        )}
        {/* face */}
        <g transform={`translate(${mirada * R * 0.12} ${hy})`}>
          <path d={`M ${-R * 0.52} ${-R * 0.3} q ${R * 0.16} ${-R * 0.12} ${R * 0.3} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M ${R * 0.22} ${-R * 0.3} q ${R * 0.16} ${-R * 0.12} ${R * 0.3} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          {gafas ? (
            <>
              <rect x={-R * 0.68} y={-R * 0.22} width={R * 0.56} height={R * 0.38} rx={R * 0.14} fill={INK} stroke="#CBA54D" strokeWidth={4} />
              <rect x={R * 0.12} y={-R * 0.22} width={R * 0.56} height={R * 0.38} rx={R * 0.14} fill={INK} stroke="#CBA54D" strokeWidth={4} />
              <path d={`M ${-R * 0.12} ${-R * 0.1} L ${R * 0.12} ${-R * 0.1}`} stroke="#CBA54D" strokeWidth={4} />
              <path d={`M ${-R * 0.56} ${-R * 0.16} l ${R * 0.12} 0`} stroke="white" strokeWidth={4} strokeLinecap="round" />
              <path d={`M ${R * 0.24} ${-R * 0.16} l ${R * 0.12} 0`} stroke="white" strokeWidth={4} strokeLinecap="round" />
            </>
          ) : blink ? (
            <>
              <path d={`M ${-R * 0.48} ${-R * 0.02} q ${R * 0.12} ${R * 0.1} ${R * 0.24} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d={`M ${R * 0.24} ${-R * 0.02} q ${R * 0.12} ${R * 0.1} ${R * 0.24} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx={-R * 0.36} cy={-R * 0.04} rx={R * 0.12} ry={R * 0.17} fill={INK} />
              <ellipse cx={R * 0.36} cy={-R * 0.04} rx={R * 0.12} ry={R * 0.17} fill={INK} />
              <circle cx={-R * 0.32} cy={-R * 0.1} r={R * 0.05} fill="white" />
              <circle cx={R * 0.4} cy={-R * 0.1} r={R * 0.05} fill="white" />
            </>
          )}
          <circle cx={-R * 0.6} cy={R * 0.3} r={R * 0.14} fill="#FF7FA8" opacity={0.55} />
          <circle cx={R * 0.6} cy={R * 0.3} r={R * 0.14} fill="#FF7FA8" opacity={0.55} />
          <path d={`M ${-R * 0.06} ${R * 0.14} q ${R * 0.08} ${R * 0.08} ${R * 0.14} 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          {boca === 'sonrisa' && <path d={`M ${-R * 0.3} ${R * 0.36} Q 0 ${R * 0.66} ${R * 0.3} ${R * 0.36}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {boca === 'abierta' && (
            <>
              <path d={`M ${-R * 0.34} ${R * 0.32} Q 0 ${R * 0.92} ${R * 0.34} ${R * 0.32} Z`} fill="#7A1F3D" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M ${-R * 0.16} ${R * 0.6} Q 0 ${R * 0.48} ${R * 0.16} ${R * 0.6} Q 0 ${R * 0.7} ${-R * 0.16} ${R * 0.6} Z`} fill="#FF7FA8" />
            </>
          )}
          {boca === 'o' && <ellipse cx={0} cy={R * 0.48} rx={R * 0.12} ry={R * 0.16} fill="#7A1F3D" stroke={INK} strokeWidth={4} />}
          {quien === 'abuelo' && (
            <path
              d={`M ${-R * 0.44} ${R * 0.36} Q ${-R * 0.22} ${R * 0.14} 0 ${R * 0.27} Q ${R * 0.22} ${R * 0.14} ${R * 0.44} ${R * 0.36} Q ${R * 0.2} ${R * 0.34} 0 ${R * 0.38} Q ${-R * 0.2} ${R * 0.34} ${-R * 0.44} ${R * 0.36} Z`}
              fill={L.hair}
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          )}
          {(quien === 'abuela' || quien === 'abuelo') && !joven && (
            <path d={`M ${-R * 0.78} ${-R * 0.02} l -${R * 0.1} -${R * 0.06} M ${-R * 0.78} ${R * 0.06} l -${R * 0.1} ${R * 0.04} M ${R * 0.78} ${-R * 0.02} l ${R * 0.1} -${R * 0.06} M ${R * 0.78} ${R * 0.06} l ${R * 0.1} ${R * 0.04}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
          )}
        </g>
        {telefono &&
          (() => {
            const sx = D.sw / 2 - 6;
            const sy = shY + 14;
            const ex = sx + 40;
            const ey = sy + 78;
            const hx = R * 0.92;
            const hy2 = hy + R * 0.42;
            const d = `M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy2}`;
            return (
              <g>
                <path d={d} fill="none" stroke={INK} strokeWidth={D.aw + 12} strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke={L.skin} strokeWidth={D.aw} strokeLinecap="round" strokeLinejoin="round" />
                <path d={`M ${sx} ${sy} L ${sx + 18} ${sy + 36}`} fill="none" stroke={INK} strokeWidth={D.aw + 16} strokeLinecap="round" />
                <path d={`M ${sx} ${sy} L ${sx + 18} ${sy + 36}`} fill="none" stroke={L.top} strokeWidth={D.aw + 4} strokeLinecap="round" />
                <g transform={`translate(${hx + 4} ${hy2 - 26}) rotate(14)`}>
                  <rect x={-15} y={-34} width={30} height={64} rx={8} fill="#5B2C91" stroke={INK} strokeWidth={4} />
                  <rect x={-10} y={-27} width={20} height={44} rx={3} fill="#C9B6F2" />
                </g>
                <circle cx={hx} cy={hy2} r={D.aw * 0.62} fill={L.skin} {...ln} />
              </g>
            );
          })()}
      </g>
    </g>
  );
};

/* ---- the medium dog: caramel coat, white chest, floppy ears, purple collar. Faces +x. ---- */
export const Perro: React.FC<{x: number; y: number; s?: number; cara?: 1 | -1; camina?: boolean; salto?: number; lengua?: boolean; seed?: number}> = ({
  x,
  y,
  s = 1,
  cara = 1,
  camina,
  salto = 0,
  lengua = true,
  seed = 0,
}) => {
  const f = useCurrentFrame();
  const coat = '#D9963F';
  const dark = '#8C5A24';
  const ph = f * 0.4;
  const sw = camina ? Math.sin(ph) * 20 : 0;
  const wag = Math.sin((f + seed * 7) / 2.4) * 22;
  const ear = Math.sin((f + seed * 5) / 5) * 8;
  const blink = (f + seed * 17) % 76 < 4;
  const legP = (lx: number, a: number) => (
    <g transform={`translate(${lx} -78) rotate(${a})`}>
      <rect x={-13} y={0} width={26} height={80} rx={13} fill={coat} {...ln} />
      <ellipse cx={4} cy={78} rx={18} ry={10} fill="white" {...ln} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y - salto}) scale(${s * cara} ${s})`}>
      <g transform={`translate(0 ${camina ? -Math.abs(Math.sin(ph)) * 6 : 0})`}>
        <g transform={`translate(-92 -112) rotate(${-30 + wag})`}>
          <path d="M 0 0 Q -30 -40 -18 -80" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M 0 0 Q -30 -40 -18 -80" stroke={coat} strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        {legP(-62, sw)}
        {legP(52, -sw)}
        <ellipse cx={0} cy={-108} rx={104} ry={52} fill={coat} {...ln} />
        <path d="M 40 -80 Q 75 -70 92 -112 Q 80 -140 60 -136 Z" fill="white" />
        <ellipse cx={-30} cy={-130} rx={36} ry={18} fill={dark} opacity={0.5} />
        {legP(-38, -sw)}
        {legP(76, sw)}
        <g transform="translate(108 -170)">
          <rect x={-40} y={26} width={60} height={18} rx={9} fill="#7B3FC4" {...ln} strokeWidth={5} transform="rotate(-20)" />
          <circle cx={-6} cy={46} r={10} fill="#CBA54D" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={50} fill={coat} {...ln} />
          <ellipse cx={42} cy={18} rx={34} ry={24} fill="#F3D4A2" {...ln} />
          <ellipse cx={70} cy={6} rx={13} ry={10} fill={INK} />
          {lengua && <path d="M 40 36 Q 44 62 56 58 Q 62 50 56 36 Z" fill="#FF6F91" stroke={INK} strokeWidth={4} />}
          <path d="M 30 30 Q 44 40 60 30" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          {blink ? (
            <path d="M 10 -10 q 9 7 18 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <ellipse cx={20} cy={-12} rx={8} ry={11} fill={INK} />
              <circle cx={23} cy={-16} r={3.5} fill="white" />
            </>
          )}
          <path d="M 8 -26 q 10 -8 20 -2" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <g transform={`translate(-22 -34) rotate(${ear})`}>
            <path d="M 0 0 Q -42 10 -36 70 Q -18 76 -6 54 Q 10 20 0 0 Z" fill={dark} {...ln} />
          </g>
        </g>
      </g>
    </g>
  );
};

/* ---- small props held in a hand (drawn upright, hand at 0,0) ---- */
export const Celular: React.FC<{s?: number; brillo?: boolean}> = ({s = 1, brillo}) => (
  <g transform={`scale(${s}) translate(-26 -70)`}>
    <rect x={0} y={0} width={52} height={92} rx={10} fill="#5B2C91" {...ln} strokeWidth={5} />
    <rect x={7} y={10} width={38} height={66} rx={4} fill={brillo ? '#FFE9A6' : '#C9B6F2'} />
    <rect x={12} y={18} width={22} height={9} rx={4} fill="white" />
    <rect x={18} y={33} width={22} height={9} rx={4} fill="#CBA54D" />
  </g>
);

export const Maleta: React.FC<{color?: string}> = ({color = '#CBA54D'}) => (
  <g transform="translate(-48 -8)">
    <path d="M 30 22 L 30 4 Q 30 -6 40 -6 L 56 -6 Q 66 -6 66 4 L 66 22" fill="none" {...ln} />
    <rect x={0} y={20} width={96} height={130} rx={16} fill={color} {...ln} />
    <path d="M 30 34 L 30 136 M 66 34 L 66 136" stroke={INK} strokeWidth={5} opacity={0.6} />
    <circle cx={18} cy={156} r={9} fill={INK} />
    <circle cx={78} cy={156} r={9} fill={INK} />
  </g>
);

/* Claudia's face in a round frame, for chats (replaces the house doodle). */
export const ClaudiaCara: React.FC<{size?: number}> = ({size = 64}) => (
  <svg width={size} height={size} viewBox="-88 -498 176 176" style={{flex: 'none', borderRadius: '50%', background: '#C9B6F2', border: `4px solid ${INK}`, boxSizing: 'border-box'}}>
    <Persona quien="claudia" x={0} y={0} seed={5} />
  </svg>
);
