/* ESTILO CÓMIC: the engine. Each scene is a comic page: a "PASO n" starburst + title on top,
   the scene's panels in the middle, and a narration box with the line at the bottom.
   Pages change with a diagonal wipe and a gold slash. Voice works like the other styles. */
import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Narracion, VOZ_INICIO, momentoPalabra, tieneVoz, vozDe, type LineaVoz} from '../../motor/voz';
import type {Historia} from '../../historias/tipos';
import {ESCENAS_COMIC} from './escenas';
import {Corazon, Estrella, F, FPS, K, clamp, pop, puntos} from './kit';
import {INK} from './personajes';

const CAMBIO = 16; // frames of the page wipe
const POR_PALABRA = 0.3; // reading pace without voice (seconds per word)
const PAUSA_INICIAL = 30; // frames the cover shows before the narrator starts (1 s)

const segundos = (texto: string) => 1.0 + texto.split(/\s+/).filter(Boolean).length * POR_PALABRA + 1.8;

const linea = (h: Historia) => {
  let at = 0;
  let paso = 0;
  return h.escenas.map((e, i) => {
    const def = ESCENAS_COMIC[e.escena];
    if (!def) throw new Error(`Escena desconocida en "${h.id}": ${e.escena}`);
    if (!def.sinCabecera) paso++;
    const voz = vozDe(h, i, e.texto);
    const inicio = i === 0 ? PAUSA_INICIAL : VOZ_INICIO;
    const secs = voz ? inicio / FPS + voz.dur + 1.0 : segundos(e.texto) + (i === 0 ? PAUSA_INICIAL / FPS : 0);
    const dur = Math.max(def.min, Math.ceil(secs * FPS));
    const s = {from: at, dur, voz, i, def, paso, inicio, ...e};
    at += dur;
    return s;
  });
};
export const framesComic = (h: Historia) => linea(h).reduce((a, s) => a + s.dur, 0) + CAMBIO;

const Pagina: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: K.pagina}}>
      <div style={{position: 'absolute', inset: 0, ...puntos(K.paginaPunto, 30), backgroundPosition: `${f * 0.4}px ${f * 0.4}px`}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, transparent 55%, rgba(18,10,36,0.55))'}} />
    </AbsoluteFill>
  );
};

const Cabecera: React.FC<{paso: number; titulo: string; corazon?: boolean}> = ({paso, titulo, corazon}) => {
  const f = useCurrentFrame();
  const b = pop(f, 0, 7);
  const t = pop(f, 5, 11);
  return (
    <>
      <svg width={300} height={300} style={{position: 'absolute', left: 30, top: 140}}>
        <g transform={`translate(150 150) rotate(${f * 0.6}) scale(${b})`}>
          <Estrella r={128} r2={102} puntas={16} fill={K.oroClaro} stroke={8} />
        </g>
        {corazon && (
          <g transform={`translate(150 158) scale(${b * 3.3 * (1 + Math.sin(f / 5) * 0.06)}) rotate(-8)`}>
            <Corazon x={0} y={0} fill="#FF5E8E" />
          </g>
        )}
      </svg>
      <div
        style={{
          display: corazon ? 'none' : undefined,
          position: 'absolute',
          left: 180,
          top: 290,
          transform: `translate(-50%,-50%) scale(${b}) rotate(-8deg)`,
          textAlign: 'center',
          fontFamily: F.sfx,
          color: K.pagina,
          lineHeight: 0.85,
        }}
      >
        <div style={{fontSize: 44, letterSpacing: 2}}>PASO</div>
        <div style={{fontSize: 124}}>{paso}</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 330,
          right: 40,
          top: 170,
          height: 230,
          display: 'flex',
          alignItems: 'center',
          transform: `translateX(${(1 - t) * 700}px) rotate(-1.5deg)`,
        }}
      >
        <div style={{fontFamily: F.titulo, fontWeight: 900, fontSize: titulo.length > 18 ? 74 : 86, lineHeight: 1.02, color: 'white', textShadow: `6px 6px 0 ${INK}`}}>
          {titulo}
        </div>
      </div>
    </>
  );
};

/* The narration box: words stamp in one by one, in sync with the voice when there is one. */
const Recuadro: React.FC<{texto: string; voz?: LineaVoz; inicio: number}> = ({texto, voz, inicio}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = pop(f, 6, 11);
  const words = texto.split(/\s+/).filter(Boolean);
  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        width: 968,
        top: 1366,
        background: K.crema,
        border: `8px solid ${INK}`,
        borderRadius: 14,
        boxShadow: `12px 12px 0 ${K.sombra}`,
        padding: '22px 32px',
        transform: `translateY(${(1 - p) * 260}px) rotate(-0.8deg)`,
        fontFamily: F.globo,
        fontWeight: 700,
        fontSize: 46,
        lineHeight: 1.2,
        color: '#251547',
        boxSizing: 'border-box',
      }}
    >
      {words.map((w, i) => {
        const at = voz ? inicio / FPS + momentoPalabra(voz, i, words.length) : inicio / FPS + 0.5 + i * POR_PALABRA;
        const k = interpolate(t, [at, at + 0.15], [0, 1], clamp);
        return (
          <span key={i} style={{display: 'inline-block', opacity: 0.12 + 0.88 * k, transform: `translateY(${(1 - k) * 10}px)`, marginRight: 13}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* New page comes in with a diagonal cut from the right and a gold slash along the edge. */
const Cambio: React.FC<{activo: boolean; children: React.ReactNode}> = ({activo, children}) => {
  const f = useCurrentFrame();
  if (!activo) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = interpolate(f, [0, CAMBIO], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
  const xt = 1080 - p * 1700;
  const xb = xt + 620;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: p >= 1 ? undefined : `polygon(${xt}px 0, 1200px 0, 1200px 1920px, ${xb}px 1920px)`}}>{children}</AbsoluteFill>
      {p < 1 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <polygon points={`${xt - 46},0 ${xt},0 ${xb},1920 ${xb - 46},1920`} fill={K.oroClaro} stroke={INK} strokeWidth={8} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* Background music for the whole video: public/music.mp3 sounds for ~54 s, so it starts again with a
   4-second crossfade as many times as needed, and fades out at the end. */
const MUSICA_DUR = 55 * FPS; // the track really ends at ~54 s (then silence)
const CRUCE = 4 * FPS;
const Musica: React.FC<{total: number; v: number}> = ({total, v}) => {
  const paso = MUSICA_DUR - CRUCE;
  const veces = Math.max(1, Math.ceil((total - CRUCE) / paso));
  return (
    <>
      {Array.from({length: veces}, (_, k) => {
        const from = k * paso;
        const len = Math.min(MUSICA_DUR, total - from);
        return (
          <Sequence key={k} from={from} durationInFrames={len}>
            <Audio
              src={staticFile('music.mp3')}
              volume={(f) => {
                const g = from + f;
                const entra = k === 0 ? interpolate(f, [0, 15], [0, 1], clamp) : interpolate(f, [0, CRUCE], [0, 1], clamp);
                const sale = k < veces - 1 ? interpolate(f, [len - CRUCE, len], [1, 0], clamp) : 1;
                const fin = interpolate(g, [total - 60, total], [1, 0], clamp);
                return v * entra * sale * fin;
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

export const Comic: React.FC<{historia: Historia}> = ({historia: h}) => {
  const {durationInFrames} = useVideoConfig();
  const musica = h.musica !== false && getStaticFiles().some((s) => s.name === 'music.mp3');
  const v = tieneVoz(h) ? 0.14 : 0.32;
  const ls = linea(h);
  return (
    <AbsoluteFill style={{background: K.pagina}}>
      {ls.map((s) => {
        const Scene = s.def.comp;
        return (
          <Sequence key={s.i} from={s.from} durationInFrames={s.dur + CAMBIO}>
            <Cambio activo={s.i > 0}>
              <Pagina />
              {!s.def.sinCabecera && <Cabecera paso={s.paso} titulo={s.titulo ?? ''} corazon={h.cabecera === 'corazon'} />}
              <Scene />
              {s.texto && <Recuadro texto={s.texto} voz={s.voz} inicio={s.inicio} />}
            </Cambio>
            {s.voz && (
              <Sequence from={s.inicio}>
                <Narracion id={h.id} i={s.i} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {musica && <Musica total={durationInFrames} v={v} />}
    </AbsoluteFill>
  );
};
