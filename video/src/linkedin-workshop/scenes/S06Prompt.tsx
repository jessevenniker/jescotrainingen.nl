import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, fade } from '../../anim';
import { Camera, Cursor, GridBg, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, line, soft, Stage, Tag } from '../parts';

// Scène 6: een goede vraag heeft vijf delen. Elk deel vliegt in als label en typt zijn tekst.
// Daarna klikt de cursor op verstuur.
const T = { tag: 0, head: 4, box: 14, chips: 30, chipGap: 20, type: 16, send: 146, cursor: 150, click: 172 };

const PARTS = [
  ['rol', 'Je bent een ervaren HR-adviseur.'],
  ['context', 'Mail aan ons team over thuiswerken.'],
  ['grenzen', 'Maximaal 150 woorden, geen jargon.'],
  ['toon', 'Vriendelijk maar direct.'],
  ['vervolgstap', 'Stel me eerst twee vragen.'],
] as const;

// Waar elk label vandaan komt: [x, y, draaiing].
const FROM: [number, number, number][] = [
  [-700, -260, -24],
  [760, -120, 28],
  [-760, 60, 18],
  [700, 220, -20],
  [0, 560, 12],
];

export const S06Prompt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const box = spring({ frame: frame - T.box, fps, config: { damping: 200 } });
  const landed = PARTS.filter((_, i) => frame >= T.chips + i * T.chipGap + 10).length;
  const done = frame >= T.click;
  const glow = interpolate(frame, [T.click, T.click + 6, T.click + 30], [0, 1, 0.35], clamp);
  const sendIn = spring({ frame: frame - T.send, fps, config: { damping: 12 } });

  return (
    <Stage bg={c.forest}>
      <GridBg />
      <Camera keys={[[0, 1.06], [140, 1], [176, 1.04]]}>
        <Content>
          <Tag at={T.tag} color={soft}>de vijf delen van een goede vraag</Tag>
          <div style={{ ...h1(66), marginTop: 24 }}>
            <Kinetic text="Eén zin is geen vraag." start={T.head} stagger={2} />
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: 44,
              background: c.night,
              border: `2px solid ${done ? c.lime : line}`,
              borderRadius: 22,
              padding: '26px 30px 30px',
              opacity: box,
              transform: `translateY(${(1 - box) * 40}px)`,
              boxShadow: `0 0 0 ${10 * glow}px rgba(198, 243, 107, ${0.25 * glow})`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 24, color: soft, marginBottom: 18 }}>
              <span>prompt</span>
              <span style={{ color: landed === 5 ? c.lime : soft }}>{landed}/5</span>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              {PARTS.map(([label, text], i) => {
                const start = T.chips + i * T.chipGap;
                const s = spring({ frame: frame - start, fps, config: { damping: 15, stiffness: 120 } });
                const [fx, fy, fr] = FROM[i];
                const typed = Math.round(interpolate(frame, [start + 10, start + 10 + T.type], [0, text.length], clamp));
                const typing = frame >= start + 10 && frame < start + 12 + T.type;
                return (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 22, height: 58 }}>
                    <span
                      style={{
                        width: 200,
                        flexShrink: 0,
                        textAlign: 'center',
                        fontFamily: mono,
                        fontSize: 24,
                        color: c.forest,
                        background: c.lime,
                        borderRadius: 999,
                        padding: '9px 0',
                        opacity: frame >= start ? 1 : 0,
                        transform: `translate(${(1 - s) * fx}px, ${(1 - s) * fy}px) rotate(${(1 - s) * fr}deg)`,
                      }}
                    >
                      {label}
                    </span>
                    <span style={{ fontSize: 31, color: c.paper, whiteSpace: 'nowrap' }}>
                      {text.slice(0, typed)}
                      <span style={{ display: 'inline-block', width: 3, height: 32, marginLeft: 3, verticalAlign: -5, background: typing && Math.floor(frame / 5) % 2 === 0 ? c.lime : 'transparent' }} />
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: 'absolute',
                right: 28,
                bottom: -30,
                fontFamily: mono,
                fontSize: 26,
                padding: '12px 26px',
                borderRadius: 999,
                background: done ? c.lime : c.paper,
                color: c.forest,
                transform: `scale(${sendIn})`,
                opacity: fade(frame, T.send, 4),
              }}
            >
              verstuur →
              <span style={{ position: 'absolute', left: '50%', top: '50%', width: 0, height: 0 }}>
                <Cursor keys={[[T.cursor, 220, 200], [T.click - 4, 0, 0], [T.click + 30, 0, 0]]} clicks={[T.click]} />
              </span>
            </div>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
