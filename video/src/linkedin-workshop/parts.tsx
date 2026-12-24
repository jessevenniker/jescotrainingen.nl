import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { clamp, fade } from '../anim';
import { c, mono, sans } from '../theme';

// Vierkant formaat voor de LinkedIn-feed.
export const SQUARE = { fps: 30, width: 1080, height: 1080 };

// Extra tinten voor donkere scènes.
export const soft = '#9db2a4';
export const line = '#2e5442';

// Boven en onder blijft ruimte vrij voor de dagdeel-klok en de voortgangsbalk.
export const Stage: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg, fontFamily: sans, color: bg === c.paper ? c.ink : c.paper }}>{children}</AbsoluteFill>
);

export const Content: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ padding: '140px 80px', justifyContent: 'center', ...style }}>{children}</AbsoluteFill>
);

export const h1 = (size = 88): React.CSSProperties => ({
  fontSize: size,
  fontWeight: 600,
  letterSpacing: '-0.035em',
  lineHeight: 1.04,
});

// Klein label met een lime blokje ervoor.
export const Tag: React.FC<{ at: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at,
  color = c.muted,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const o = fade(frame, at, 10);
  const w = interpolate(frame, [at, at + 10], [0, 12], clamp);
  return (
    <div style={{ fontFamily: mono, fontSize: 26, color, display: 'flex', alignItems: 'center', gap: 14, opacity: o, ...style }}>
      <span style={{ width: w, height: 12, background: c.lime, flexShrink: 0 }} />
      {children}
    </div>
  );
};

// Eén stipje is één collega. `joinAt` is het frame waarop het groen wordt (null = blijft leeg).
export const Dot: React.FC<{ frame: number; appearAt: number; joinAt: number | null; size: number }> = ({ frame, appearAt, joinAt, size }) => {
  const appear = fade(frame, appearAt, 10);
  const fill = joinAt === null ? 0 : fade(frame, joinAt, 8);
  const flash = joinAt === null ? 0 : interpolate(frame, [joinAt, joinAt + 4, joinAt + 18], [0, 1, 0], clamp);
  const pop = joinAt === null ? 1 : 1 + 0.22 * interpolate(frame - joinAt, [0, 5, 14], [0, 1, 0], clamp);
  const ring = joinAt === null ? 0 : interpolate(frame - joinAt, [0, 20], [1, 2.2], clamp);
  const ringO = joinAt === null ? 0 : interpolate(frame - joinAt, [0, 20], [0.7, 0], clamp);

  return (
    <span style={{ position: 'relative', width: size, height: size }}>
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: size / 2,
          border: `3px solid ${c.lime}`,
          transform: `scale(${ring})`,
          opacity: ringO,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: size / 2,
          boxSizing: 'border-box',
          border: `2px solid ${fill > 0.5 ? 'transparent' : c.rule}`,
          background: fill > 0 ? (flash > 0.3 ? c.lime : c.green) : 'transparent',
          opacity: appear,
          transform: `scale(${(0.5 + 0.5 * appear) * pop})`,
        }}
      />
    </span>
  );
};

export const DOTS = 12;
// Deze drie collega's gebruiken AI al.
export const EARLY = [2, 7, 9];
