import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { fade, rise } from '../../anim';
import { Camera, Kinetic } from '../../fx';
import { c } from '../../theme';
import { Content, h1, Stage, Tag } from '../parts';

// Scène 9, oefening "wat mag erin?": kaartjes met soorten informatie vliegen naar
// drie stapels: mag, eerst checken, nooit.
const T = { tag: 0, head: 4, cols: 18, cards: 34, cardGap: 15, caption: 136 };

const COLS = [
  { label: 'mag', bg: c.green, fg: c.paper },
  { label: 'eerst checken', bg: c.lime, fg: c.forest },
  { label: 'nooit', bg: c.ink, fg: c.paper },
];

const CARDS: [string, number][] = [
  ['openbare websitetekst', 0],
  ['klantgegevens', 2],
  ['interne notulen', 1],
  ['eigen conceptmail', 0],
  ['personeelsdossier', 2],
  ['offerte met prijzen', 1],
];

const AREA_W = 920;
const COL_W = 293;
const GAP = (AREA_W - 3 * COL_W) / 2;
const CARD_W = COL_W - 24;
const CARD_H = 64;

export const S09Sorteren: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stacks = [0, 0, 0];

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1.04], [180, 1]]}>
        <Content>
          <Tag at={T.tag} color={c.green}>oefening · wat mag erin?</Tag>
          <div style={{ ...h1(64), marginTop: 24 }}>
            <Kinetic text="Wat mag wel in AI, en wat niet?" start={T.head} stagger={2} />
          </div>

          <div style={{ position: 'relative', width: AREA_W, height: 330, marginTop: 40 }}>
            {COLS.map((col, i) => (
              <div
                key={col.label}
                style={{
                  position: 'absolute',
                  left: i * (COL_W + GAP),
                  top: 0,
                  width: COL_W,
                  height: 330,
                  borderRadius: 20,
                  border: `2px dashed ${c.rule}`,
                  ...rise(frame, T.cols + i * 4, 20),
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '20px 20px 0', fontSize: 30, fontWeight: 600 }}>
                  <span style={{ width: 18, height: 18, borderRadius: 9, background: col.bg, border: col.bg === c.lime ? `2px solid ${c.green}` : 'none' }} />
                  {col.label}
                </div>
              </div>
            ))}

            {CARDS.map(([text, col], k) => {
              const start = T.cards + k * T.cardGap;
              const p = spring({ frame: frame - start - 5, fps, config: { damping: 15, stiffness: 110 } });
              const slot = stacks[col]++;
              const x0 = AREA_W / 2 - CARD_W / 2;
              const y0 = -150;
              const x1 = col * (COL_W + GAP) + 12;
              const y1 = 86 + slot * (CARD_H + 14);
              const x = interpolate(p, [0, 1], [x0, x1]);
              const y = interpolate(p, [0, 1], [y0, y1]) - Math.sin(Math.min(1, p) * Math.PI) * 80;
              const landed = p > 0.85;
              const C = COLS[col];
              return (
                <div
                  key={text}
                  style={{
                    position: 'absolute',
                    left: x,
                    top: y,
                    width: CARD_W,
                    height: CARD_H,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 20px',
                    fontSize: 25,
                    fontWeight: 500,
                    background: landed ? C.bg : c.white,
                    color: landed ? C.fg : c.ink,
                    border: `2px solid ${landed ? 'transparent' : c.rule}`,
                    boxShadow: '0 16px 30px -18px rgba(20, 35, 27, 0.4)',
                    opacity: fade(frame, start, 5),
                    transform: `rotate(${(1 - p) * (k % 2 ? 9 : -9)}deg) scale(${interpolate(fade(frame, start, 5), [0, 1], [0.7, 1])})`,
                    zIndex: 10 + k,
                  }}
                >
                  {text}
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: 40, fontWeight: 500, color: c.ink2, marginTop: 34 }}>
            <Kinetic text="Waar jullie het oneens zijn, begint het gesprek." start={T.caption} stagger={2} />
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
