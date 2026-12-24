import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp } from './anim';
import { c } from './theme';

// Bouwstenen voor een levendige, moderne video. Te gebruiken in elke Jesco-video.

const inOut = Easing.inOut(Easing.cubic);

// Tekst waarvan elk woord met een veer uit een masker omhoog komt.
export const Kinetic: React.FC<{ text: string; start: number; stagger?: number; style?: React.CSSProperties }> = ({
  text,
  start,
  stagger = 3,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  return (
    <span style={style}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - start - i * stagger, fps, config: { damping: 16, mass: 0.7, stiffness: 160 } });
        return (
          <React.Fragment key={i}>
            <span
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                verticalAlign: 'top',
                padding: '0.1em 0.04em 0.16em',
                margin: '-0.1em -0.04em -0.16em',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: `translateY(${(1 - s) * 120}%) rotate(${(1 - s) * 8}deg)`,
                  transformOrigin: 'left bottom',
                }}
              >
                {w}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </span>
  );
};

// Camera: zoomt en schuift de inhoud. keys = [frame, schaal, x, y].
export type CamKey = [number, number, number?, number?];
export const Camera: React.FC<{ keys: CamKey[]; origin?: string; children: React.ReactNode }> = ({ keys, origin = '50% 50%', children }) => {
  const frame = useCurrentFrame();
  const at = keys.map((k) => k[0]);
  const o = { ...clamp, easing: inOut };
  const s = interpolate(frame, at, keys.map((k) => k[1]), o);
  const x = interpolate(frame, at, keys.map((k) => k[2] ?? 0), o);
  const y = interpolate(frame, at, keys.map((k) => k[3] ?? 0), o);
  return <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

// Lichte filmkorrel over het hele beeld, verspringt elke twee frames.
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.1 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 40;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity, mixBlendMode: 'overlay' }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

// Raster van dunne lijnen dat langzaam schuift. Voor donkere scènes.
export const GridBg: React.FC<{ color?: string; size?: number }> = ({ color = 'rgba(198, 243, 107, 0.07)', size = 60 }) => {
  const frame = useCurrentFrame();
  const o = frame * 0.4;
  const mask = 'radial-gradient(circle at 50% 50%, black 25%, transparent 75%)';
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        backgroundPosition: `${o}px ${o}px`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
};

// Muiscursor. keys = [frame, x, y] ten opzichte van het element waar hij in staat.
// Bij elk frame in `clicks` drukt hij in en komt er een lime ring. Vanaf `out` vervaagt hij.
export const Cursor: React.FC<{ keys: [number, number, number][]; clicks?: number[]; out?: number }> = ({ keys, clicks = [], out }) => {
  const frame = useCurrentFrame();
  const at = keys.map((k) => k[0]);
  const o = { ...clamp, easing: inOut };
  const x = interpolate(frame, at, keys.map((k) => k[1]), o);
  const y = interpolate(frame, at, keys.map((k) => k[2]), o);
  const show = interpolate(frame, [at[0], at[0] + 6], [0, 1], clamp) * (out === undefined ? 1 : interpolate(frame, [out, out + 8], [1, 0], clamp));
  let press = 1;
  let ring = 0;
  let ringO = 0;
  for (const cl of clicks) {
    press *= interpolate(frame, [cl - 3, cl, cl + 6], [1, 0.82, 1], clamp);
    if (frame >= cl && frame < cl + 18) {
      ring = interpolate(frame, [cl, cl + 18], [0.3, 1.6], clamp);
      ringO = interpolate(frame, [cl, cl + 18], [0.9, 0], clamp);
    }
  }
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity: show, pointerEvents: 'none', zIndex: 10 }}>
      <div
        style={{
          position: 'absolute',
          left: -40,
          top: -40,
          width: 80,
          height: 80,
          borderRadius: 40,
          border: `4px solid ${c.lime}`,
          transform: `scale(${ring})`,
          opacity: ringO,
        }}
      />
      <svg width="44" height="44" viewBox="0 0 24 24" style={{ transform: `scale(${press})`, transformOrigin: '4px 2px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}>
        <path d="M4 2 L4 19 L8.5 14.8 L11.6 21.5 L14.3 20.3 L11.3 13.7 L17.5 13.4 Z" fill={c.ink} stroke={c.paper} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
