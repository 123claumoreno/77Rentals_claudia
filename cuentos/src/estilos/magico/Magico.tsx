/* MÁGICO: the style of the "canales de contacto" poster (posters/contacto/contacto-magico.html).
   One continuous background (Cartagena sunset fading into a purple night, twinkling stars, golden
   butterflies), and on top, per scene, the poster's pieces appearing in time with the voice.
   The narrated line shows at the bottom, each word lighting up as it is said.
   Brand: logo77 on its own purple as a rounded card; purple, gold, white, plus sunset accents. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadFraunces} from '@remotion/google-fonts/Fraunces';
import {loadFont as loadVibes} from '@remotion/google-fonts/GreatVibes';
import {loadFont as loadManrope} from '@remotion/google-fonts/Manrope';
import {Narracion, VOZ_INICIO, momentoPalabra, tieneVoz, vozDe, type LineaVoz} from '../../motor/voz';
import type {Historia} from '../../historias/tipos';

const serif = loadFraunces('normal', {weights: ['400', '500'], subsets: ['latin']}).fontFamily;
loadFraunces('italic', {weights: ['400', '500'], subsets: ['latin']});
const script = loadVibes('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
const sans = loadManrope('normal', {weights: ['500', '600', '700'], subsets: ['latin']}).fontFamily;

const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const K = {
  logo: '#3B2055', purple: '#341D63', dark: '#251547', night: '#1E1038',
  gold: '#CBA54D', goldLight: '#E0C585', pale: '#F6E3A8', white: '#FFFFFF',
  coral: '#F2836B', rose: '#E77FA8', lilac: '#B9A3E3', muted: '#6F677E',
};
const SHINE = `linear-gradient(100deg, ${K.pale} 0%, ${K.gold} 45%, ${K.coral} 100%)`;
const FUNDIDO = 14;

/* ---------- helpers ---------- */
const useIn = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  return spring({frame: f - delay, fps: FPS, config: {damping, mass: 0.7}});
};
/** frame at which word i of the narrated line is said (falls back to a reading pace) */
const alDecir = (voz: LineaVoz | undefined, texto: string, palabra: string) => {
  const words = texto.split(/\s+/).filter(Boolean);
  const i = Math.max(0, words.findIndex((w) => w.toLowerCase().replace(/[^\p{L}]/gu, '').startsWith(palabra.toLowerCase())));
  const s = voz ? momentoPalabra(voz, i, words.length) : i * 0.36;
  return Math.max(0, VOZ_INICIO + Math.round(s * FPS) - 5);
};

const Icono: React.FC<{d: React.ReactNode; size?: number; color?: string}> = ({d, size = 40, color = K.goldLight}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const I = {
  casa: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>,
  palma: <><path d="M12 21V9" /><path d="M12 9c-1-3-4-4-7-3 2 0 4 1 5 3" /><path d="M12 9c1-3 4-4 7-3-2 0-4 1-5 3" /><path d="M12 9c-3-1-6 0-7 3 2-1 5-2 7-3z" /><path d="M12 9c3-1 6 0 7 3-2-1-5-2-7-3z" /><path d="M6 21h12" /></>,
  brujula: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
  wa: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" fill="currentColor" stroke="none" /></>,
  correo: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" /></>,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></>,
};

const Logo: React.FC<{w: number}> = ({w}) => (
  <Img src={staticFile('img/logo.jpeg')} style={{width: w, display: 'block', borderRadius: w * 0.12, boxShadow: `0 0 0 3px rgba(224,197,133,.55), 0 0 60px rgba(246,227,168,.35)`}} />
);
const Brillo: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
  <div style={{fontFamily: script, fontSize: size, lineHeight: 1.1, background: SHINE, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', padding: '0 30px', filter: 'drop-shadow(0 0 22px rgba(242,131,107,.35))', ...style}}>{children}</div>
);
const Pop: React.FC<{at: number; children: React.ReactNode; y?: number; style?: React.CSSProperties}> = ({at, children, y = 60, style}) => {
  const p = useIn(at);
  return <div style={{opacity: interpolate(p, [0, 1], [0, 1], clamp), transform: `translateY(${(1 - p) * y}px) scale(${0.9 + 0.1 * p})`, ...style}}>{children}</div>;
};
const Chip: React.FC<{icon: React.ReactNode; children: React.ReactNode}> = ({icon, children}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, borderRadius: 999, padding: '26px 50px 26px 32px', fontFamily: sans, fontWeight: 600, fontSize: 64, color: K.white,
    background: `linear-gradient(${K.dark}, ${K.dark}) padding-box, ${SHINE} border-box`, border: '4px solid transparent', boxShadow: '0 0 40px rgba(246,227,168,.18)'}}>
    <Icono d={icon} size={68} />{children}
  </div>
);
const Tarjeta: React.FC<{icon: React.ReactNode; lab: string; val: string; claro?: boolean}> = ({icon, lab, val, claro = true}) => (
  <div style={{width: 920, display: 'flex', alignItems: 'center', gap: 30, padding: '32px 40px', borderRadius: 40, textAlign: 'left',
    background: claro ? K.white : 'rgba(255,255,255,.08)', border: claro ? 'none' : '2px solid rgba(224,197,133,.55)', boxShadow: claro ? '0 14px 40px rgba(10,4,25,.4)' : 'none'}}>
    <div style={{width: 92, height: 92, borderRadius: 46, background: SHINE, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: K.dark}}>
      <Icono d={icon} size={52} color={K.dark} />
    </div>
    <div>
      <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, letterSpacing: '.14em', textTransform: 'uppercase', color: claro ? K.muted : K.goldLight}}>{lab}</div>
      <div style={{fontFamily: sans, fontWeight: 700, fontSize: 60, color: claro ? K.purple : K.white, marginTop: 4, whiteSpace: 'nowrap'}}>{val}</div>
    </div>
  </div>
);

/* ---------- background: sunset photo into night, stars and butterflies ---------- */
const STARS = [[70, 700, 44], [990, 760, 34], [40, 1150, 28], [1010, 1100, 40], [80, 1600, 34], [985, 1520, 28], [880, 300, 30], [150, 250, 24], [520, 160, 20], [300, 980, 18], [780, 1250, 22]];
const DOTS = [[160, 820], [1030, 880], [60, 1380], [1020, 1300], [190, 1800], [900, 1820], [1000, 520], [100, 520], [640, 1720], [420, 600]];
const FLIES = [[860, 400, 96, -18, 0], [100, 1700, 72, 14, 40], [950, 1660, 60, -10, 80], [120, 900, 56, 10, 20]];
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = 1.08 - 0.06 * Math.min(1, f / 900);
  return (
    <AbsoluteFill style={{background: `radial-gradient(600px 420px at 85% 62%, rgba(231,127,168,.22), transparent 70%), radial-gradient(640px 480px at 10% 78%, rgba(185,163,227,.20), transparent 70%), linear-gradient(to bottom, ${K.logo} 0%, ${K.logo} 30%, ${K.purple} 65%, ${K.night} 100%)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 760, overflow: 'hidden'}}>
        <Img src={staticFile('img/atardecer.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', transform: `scale(${zoom})`}} />
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(59,32,85,0) 30%, rgba(59,32,85,.75) 70%, ${K.logo} 96%)`}} />
      </div>
      {STARS.map(([x, y, w], i) => (
        <svg key={i} viewBox="0 0 24 24" width={w} height={w} style={{position: 'absolute', left: x, top: y, color: K.pale, opacity: 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(f / 9 + i * 1.7)), transform: `scale(${0.8 + 0.25 * Math.sin(f / 9 + i * 1.7)})`, filter: 'drop-shadow(0 0 8px rgba(246,227,168,.9))'}}>
          <path fill="currentColor" d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z" />
        </svg>
      ))}
      {DOTS.map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: y - ((f * 0.4 + i * 37) % 60), width: 7, height: 7, borderRadius: 4, background: K.pale, boxShadow: '0 0 10px 3px rgba(246,227,168,.7)', opacity: 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(f / 7 + i))}} />
      ))}
      {FLIES.map(([x, y, w, r, o], i) => {
        const t = (f + o) / FPS;
        const flap = 0.35 + 0.65 * Math.abs(Math.cos(t * 5));
        return (
          <div key={i} style={{position: 'absolute', left: x + 22 * Math.sin(t * 0.8), top: y + 16 * Math.cos(t * 1.1), width: w, transform: `rotate(${r}deg)`, color: K.gold, filter: 'drop-shadow(0 0 10px rgba(246,227,168,.55))'}}>
            <svg viewBox="0 0 64 48" width={w}>
              <g style={{transformOrigin: '32px 24px', transform: `scaleX(${flap})`}} fill="currentColor">
                <path d="M31 24C27 10 14 0 5 4c-6 3-2 14 8 18-9 3-12 13-5 17 7 4 18-4 23-15z" opacity=".95" />
                <path d="M33 24c4-14 17-24 26-20 6 3 2 14-8 18 9 3 12 13 5 17-7 4-18-4-23-15z" opacity=".8" />
              </g>
              <path d="M32 14v22" stroke="#7a5a1c" strokeWidth="2" />
            </svg>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: SHINE}} />
    </AbsoluteFill>
  );
};

/* ---------- scenes: each gets the narrated line and its voice timing ---------- */
type P = {texto: string; voz?: LineaVoz};
/** centres the scene's pieces in the space left above the caption (abajo = room kept at the bottom) */
const Centro: React.FC<{children: React.ReactNode; top?: number; abajo?: number}> = ({children, top = 240, abajo = 520}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: top, paddingBottom: abajo, textAlign: 'center', color: K.white}}>{children}</AbsoluteFill>
);

const Portada: React.FC<P> = () => {
  const p = useIn(0, 12);
  const f = useCurrentFrame();
  const reveal = interpolate(f, [12, 40], [0, 100], clamp);
  return (
    <Centro>
      <div style={{transform: `scale(${0.6 + 0.4 * p})`, opacity: p}}><Logo w={380} /></div>
      <div style={{marginTop: 70, clipPath: `inset(0 ${100 - reveal}% 0 0)`}}><Brillo size={210}>¡Recuerda!</Brillo></div>
    </Centro>
  );
};
const Servicios: React.FC<P> = ({texto, voz}) => (
  <Centro>
    <Pop at={0}><div style={{fontFamily: serif, fontSize: 96, lineHeight: 1.1}}>¿Buscas…</div></Pop>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44, marginTop: 70}}>
      <Pop at={alDecir(voz, texto, 'hospedaje')}><Chip icon={I.casa}>Hospedaje</Chip></Pop>
      <Pop at={alDecir(voz, texto, 'tour')}><Chip icon={I.palma}>Tours turísticos</Chip></Pop>
      <Pop at={alDecir(voz, texto, 'coaching')}><Chip icon={I.brujula}>Coaching personalizado</Chip></Pop>
    </div>
  </Centro>
);
const Whatsapp: React.FC<P> = ({texto, voz}) => {
  const wa = alDecir(voz, texto, 'whatsapp');
  return (
    <Centro>
      <Pop at={0}><Brillo size={150}>Escríbenos</Brillo></Pop>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, marginTop: 50}}>
        <Pop at={wa}><Tarjeta icon={I.wa} lab="WhatsApp" val="+57 304 673 6241" /></Pop>
        <Pop at={wa + 8}><Tarjeta icon={I.wa} lab="WhatsApp alterno" val="+57 350 205 3147" /></Pop>
        <Pop at={alDecir(voz, texto, 'correo')}><Tarjeta icon={I.correo} lab="Correo" val="team@77rentals.com" claro={false} /></Pop>
      </div>
    </Centro>
  );
};
const Redes: React.FC<P> = ({texto, voz}) => (
  <Centro>
    <Pop at={0}><Brillo size={150}>Encuéntranos</Brillo></Pop>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, marginTop: 50}}>
      <Pop at={alDecir(voz, texto, 'web')}><Tarjeta icon={I.web} lab="Página web" val="77rentals.com" claro={false} /></Pop>
      <Pop at={alDecir(voz, texto, 'instagram')}><Tarjeta icon={I.ig} lab="Instagram" val="@co77rentals" claro={false} /></Pop>
    </div>
  </Centro>
);
const Ciudades: React.FC<P> = ({texto, voz}) => {
  const f = useCurrentFrame();
  const line = interpolate(f, [0, 30], [0, 1], clamp);
  const nombres: [string, string][] = [['Cartagena', 'cartagena'], ['Santa Marta', 'santa'], ['Bogotá', 'bogot']];
  return (
    <Centro>
      <div style={{width: 600 * line, height: 3, background: `linear-gradient(90deg, transparent, ${K.goldLight}, transparent)`}} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 30, marginTop: 50}}>
        {nombres.map(([n, k], i) => (
          <Pop key={n} at={alDecir(voz, texto, k)}>
            <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 140, lineHeight: 1.05, color: [K.white, K.goldLight, K.lilac][i], textShadow: '0 0 30px rgba(246,227,168,.25)'}}>{n}</div>
          </Pop>
        ))}
      </div>
      <Pop at={alDecir(voz, texto, 'esperan')}><Brillo size={110} style={{marginTop: 40}}>te esperan</Brillo></Pop>
    </Centro>
  );
};
/* booking platforms where guests can also find 77Rentals (logos from brand/platforms, used as they are) */
const PLATAFORMAS: [string, number][] = [['expedia', 80], ['booking', 58], ['airbnb', 84], ['despegar', 94]];
const Cierre: React.FC<P> = ({texto, voz}) => {
  const fin = alDecir(voz, texto, 'moreno') + 12;
  return (
    <AbsoluteFill style={{alignItems: 'center', textAlign: 'center', color: K.white, paddingTop: 250}}>
      <Pop at={0}><Logo w={300} /></Pop>
      <Pop at={alDecir(voz, texto, 'your')}>
        <div style={{fontFamily: script, fontSize: 140, lineHeight: 1.1, color: K.rose, textShadow: '0 0 26px rgba(231,127,168,.5)', marginTop: 40}}>Your host</div>
      </Pop>
      <Pop at={alDecir(voz, texto, 'claudia')}>
        <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 112, lineHeight: 1.05}}>Claudia Moreno</div>
      </Pop>
      <Pop at={fin}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 34, fontFamily: sans, fontWeight: 700, fontSize: 58, letterSpacing: '.04em', color: K.goldLight}}>
          <Icono d={I.wa} size={60} />+57 304 673 6241
        </div>
        <div style={{fontFamily: sans, fontWeight: 600, fontSize: 42, marginTop: 14}}>77rentals.com</div>
      </Pop>
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 270}}>
        <Pop at={fin + 14}>
          <div style={{fontFamily: sans, fontWeight: 700, fontSize: 26, letterSpacing: '.2em', textTransform: 'uppercase', color: K.goldLight, marginBottom: 18}}>Reserva también en</div>
          <div style={{background: K.white, borderRadius: 36, padding: '34px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px 36px', alignItems: 'center', justifyItems: 'center', boxShadow: '0 14px 40px rgba(10,4,25,.4)'}}>
            {PLATAFORMAS.map(([n, h], i) => (
              <Pop key={n} at={fin + 18 + i * 5} y={20}>
                <Img src={staticFile(`img/plataformas/${n}.svg`)} style={{height: h, maxWidth: 360, objectFit: 'contain', display: 'block'}} />
              </Pop>
            ))}
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

/** min = shortest the scene may last (frames); sub = show the narrated line as a caption */
export const ESCENAS_MAGICO: Record<string, {comp: React.FC<P>; min: number; sub: boolean}> = {
  portada: {comp: Portada, min: 90, sub: true},
  servicios: {comp: Servicios, min: 90, sub: true},
  whatsapp: {comp: Whatsapp, min: 90, sub: true},
  redes: {comp: Redes, min: 90, sub: true},
  ciudades: {comp: Ciudades, min: 90, sub: true},
  cierre: {comp: Cierre, min: 150, sub: false},
};

/* ---------- caption: the narrated line, words lighting up as they are said ---------- */
const Subtitulo: React.FC<P> = ({texto, voz}) => {
  const t = useCurrentFrame() / FPS;
  const words = texto.split(/\s+/).filter(Boolean);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', paddingBottom: 300, paddingLeft: 90, paddingRight: 90}}>
      <div style={{fontFamily: serif, fontSize: 62, lineHeight: 1.2, textAlign: 'center', textWrap: 'balance', textShadow: '0 2px 18px rgba(20,8,40,.7)'}}>
        {words.map((w, i) => {
          const at = voz ? VOZ_INICIO / FPS + momentoPalabra(voz, i, words.length) : 0.3 + i * 0.36;
          return <span key={i} style={{color: t >= at ? K.white : 'rgba(255,255,255,.28)'}}>{w} </span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- engine ---------- */
const linea = (h: Historia) => {
  let at = 0;
  return h.escenas.map((e, i) => {
    const def = ESCENAS_MAGICO[e.escena];
    if (!def) throw new Error(`Escena desconocida en "${h.id}": ${e.escena}`);
    const voz = vozDe(h, i, e.texto);
    const secs = voz ? VOZ_INICIO / FPS + voz.dur + 0.35 : 1 + e.texto.split(/\s+/).length * 0.36;
    const dur = Math.max(def.min, Math.ceil(secs * FPS) + FUNDIDO);
    const s = {from: at, dur, voz, i, def, ...e};
    at += dur;
    return s;
  });
};
export const framesMagico = (h: Historia) => linea(h).reduce((a, s) => a + s.dur, 0) + 30; // hold the closing card

const Fundido: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, FUNDIDO + 4, dur - 8, dur + 2], [0, 1, 1, 0], {...clamp, easing: Easing.out(Easing.quad)});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Magico: React.FC<{historia: Historia}> = ({historia: h}) => {
  const {durationInFrames} = useVideoConfig();
  // music: our own light tune (scripts/musica-alegre.py) when it is there, else the kit's music.mp3
  const pista = ['musica-alegre.mp3', 'music.mp3'].find((n) => getStaticFiles().some((s) => s.name === n));
  const musica = h.musica !== false && !!pista;
  const v = tieneVoz(h) ? 0.1 : 0.3; // very soft under the voice
  const sec = linea(h);
  return (
    <AbsoluteFill>
      <Fondo />
      {sec.map((s, k) => {
        const Scene = s.def.comp;
        const last = k === sec.length - 1;
        const len = last ? durationInFrames - s.from : s.dur + FUNDIDO;
        return (
          <Sequence key={s.i} from={s.from} durationInFrames={len}>
            <Fundido dur={last ? len + FUNDIDO : s.dur}>
              <Scene texto={s.texto} voz={s.voz} />
              {s.def.sub && <Subtitulo texto={s.texto} voz={s.voz} />}
            </Fundido>
            {s.voz && (
              <Sequence from={VOZ_INICIO}>
                <Narracion id={h.id} i={s.i} />
              </Sequence>
            )}
          </Sequence>
        );
      })}
      {musica && pista && <Audio src={staticFile(pista)} volume={(f) => interpolate(f, [0, 15, durationInFrames - 45, durationInFrames], [0, v, v, 0], clamp)} />}
    </AbsoluteFill>
  );
};
