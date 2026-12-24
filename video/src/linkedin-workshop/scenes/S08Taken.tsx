import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, Stage, Tag } from '../parts';

// Scène 8: oefenen met eigen werk. Echte taken worden als kaarten op een stapel gelegd.
const T = { tag: 0, cards: 6, cardGap: 10, line1: 62, line2: 72 };

const TASKS: [string, number, number][] = [
  ['Notulen samenvatten', -5, -30],
  ['Klantmail beantwoorden', 4, 20],
  ['Offerte nalopen', -2, -10],
  ['Beleid in gewone taal', 5, 26],
  ['Overleg voorbereiden', -1, 0],
];

export const S08Taken: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1.05], [120, 1]]}>
        <Content>
          <Tag at={T.tag} color={c.green}>oefenen met jullie eigen taken</Tag>
          <div style={{ position: 'relative', height: 330, marginTop: 40 }}>
            {TASKS.map(([task, rot, dx], i) => {
              const s = spring({ frame: frame - (T.cards + i * T.cardGap), fps, config: { damping: 14, stiffness: 140 } });
              return (
                <div
                  key={task}
                  style={{
                    position: 'absolute',
                    left: 70 + dx,
                    top: 40 + i * 14,
                    width: 780,
                    height: 160,
                    background: c.white,
                    border: `2px solid ${c.rule}`,
                    borderRadius: 22,
                    boxShadow: '0 24px 50px -24px rgba(20, 35, 27, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 30,
                    padding: '0 44px',
                    opacity: frame >= T.cards + i * T.cardGap ? 1 : 0,
                    transform: `translateY(${(1 - s) * 700}px) rotate(${rot + (1 - s) * rot * 4}deg)`,
                  }}
                >
                  <span style={{ fontFamily: mono, fontSize: 26, color: c.green }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: 50, fontWeight: 500, letterSpacing: '-0.02em' }}>{task}</span>
                </div>
              );
            })}
          </div>
          <div style={{ ...h1(88), marginTop: 70 }}>
            <Kinetic text="Geen voorbeeldjes." start={T.line1} />
            <br />
            <span style={{ color: c.green }}>
              <Kinetic text="Jullie eigen werk." start={T.line2} />
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
