import { interpolate, interpolateColors, useCurrentFrame } from 'remotion';
import { clamp, fade } from '../anim';
import { c, mono } from '../theme';
import { line, soft } from './parts';

// Doorlopende laag over de video tijdens de drie delen van het dagdeel:
// linksboven het deel, rechtsboven een klok die door het dagdeel loopt, onderaan een voortgangsbalk.
// Kleuren schakelen mee met lichte en donkere scènes.

const CHAPTERS = [
  { n: '01', name: 'hoe AI denkt', from: 0, to: 45 },
  { n: '02', name: 'prompten met eigen werk', from: 45, to: 120 },
  { n: '03', name: 'afspraken maken', from: 120, to: 180 },
];
const TOTAL = 180;

export type ChromeProps = { starts: number[]; durs: number[]; trs: number[]; dark: number[]; chapter: number[] };

const clock = (min: number) => `${Math.floor(min / 60)}:${String(Math.floor(min % 60)).padStart(2, '0')}`;

export const Chrome: React.FC<ChromeProps> = ({ starts, durs, trs, dark, chapter }) => {
  const frame = useCurrentFrame();

  // Donker of licht: tijdens een overgang mengen.
  let d = 0;
  starts.forEach((s, i) => {
    if (frame >= s && frame < s + durs[i]) {
      d = dark[i];
      if (i > 0 && frame < s + trs[i - 1]) d = interpolate(frame, [s, s + trs[i - 1]], [dark[i - 1], dark[i]], clamp);
    }
  });

  // Begin en eind van elk deel in frames.
  const range = CHAPTERS.map((_, k) => {
    const idx = chapter.map((ch, i) => (ch === k + 1 ? i : -1)).filter((i) => i >= 0);
    const first = idx[0];
    const last = idx[idx.length - 1];
    return [starts[first] + (trs[first - 1] ?? 0) / 2, starts[last] + durs[last] - (trs[last] ?? 0) / 2] as const;
  });

  let minutes = 0;
  let current = -1;
  range.forEach(([a, b], k) => {
    if (frame >= a) {
      minutes = interpolate(frame, [a, b], [CHAPTERS[k].from, CHAPTERS[k].to], clamp);
      current = k;
    }
  });

  const visible = fade(frame, range[0][0], 10) * (1 - fade(frame, range[2][1] - 4, 10));
  if (visible <= 0 || current < 0) return null;

  const fg = interpolateColors(d, [0, 1], [c.ink, c.paper]);
  const muted = interpolateColors(d, [0, 1], [c.muted, soft]);
  const track = interpolateColors(d, [0, 1], [c.rule, line]);
  const fill = interpolateColors(d, [0, 1], [c.green, c.lime]);
  const ch = CHAPTERS[current];
  const since = frame - range[current][0];
  const labelIn = fade(frame, range[current][0], 10);

  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: mono, opacity: visible, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 80, top: 54, fontSize: 24, color: fg, display: 'flex', gap: 16, overflow: 'hidden', height: 34 }}>
        <span style={{ color: fill }}>{ch.n}</span>
        <span style={{ display: 'inline-block', transform: `translateY(${(1 - labelIn) * 30}px)`, opacity: since < 0 ? 0 : labelIn }}>{ch.name}</span>
      </div>
      <div style={{ position: 'absolute', right: 80, top: 54, fontSize: 24, color: muted }}>
        <span style={{ color: fg }}>{clock(minutes)}</span> / 3:00
      </div>

      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 58, display: 'flex', gap: 8 }}>
        {CHAPTERS.map((chap) => {
          const part = interpolate(minutes, [chap.from, chap.to], [0, 1], clamp);
          return (
            <div key={chap.n} style={{ flex: (chap.to - chap.from) / TOTAL, height: 6, borderRadius: 3, background: track, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: fill, transform: `scaleX(${part})`, transformOrigin: 'left' }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 24, height: 24, fontSize: 18, color: muted }}>
        {CHAPTERS.map((chap) => (
          <span key={chap.n} style={{ position: 'absolute', left: `${(chap.from / TOTAL) * 100}%` }}>
            {clock(chap.from)}
          </span>
        ))}
        <span style={{ position: 'absolute', right: 0 }}>3:00</span>
      </div>
    </div>
  );
};
