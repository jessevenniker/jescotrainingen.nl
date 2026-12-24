import { interpolate, useCurrentFrame } from 'remotion';
import { clamp, easeInOut, rise } from '../../anim';
import { Camera, GridBg, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, soft, Stage } from '../parts';

// Scène 2: titelkaart van de training, met de drie delen van het dagdeel.
const T = { sub: 4, title: 12, bar: 30, parts: 44, partGap: 8 };

const PARTS = [
  ['01', 'hoe AI denkt, en hoe wij denken'],
  ['02', 'prompten met eigen werk'],
  ['03', 'samen afspraken maken'],
];

export const S02Titel: React.FC = () => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [T.bar, T.bar + 20], [0, 1], { ...clamp, easing: easeInOut });

  return (
    <Stage bg={c.night}>
      <GridBg />
      <Camera keys={[[0, 1], [105, 1.06]]}>
        <Content>
          <div style={{ fontFamily: mono, fontSize: 28, color: soft }}>
            <Kinetic text="de training · één dagdeel · 3 uur" start={T.sub} stagger={2} />
          </div>
          <div style={{ ...h1(170), letterSpacing: '-0.05em', marginTop: 24 }}>
            <Kinetic text="AI in je werk" start={T.title} stagger={4} />
          </div>
          <div style={{ height: 14, width: 560, background: c.lime, marginTop: 20, transform: `scaleX(${bar})`, transformOrigin: 'left' }} />
          <div style={{ marginTop: 70, display: 'grid', gap: 18 }}>
            {PARTS.map(([n, label], i) => (
              <div key={n} style={{ display: 'flex', gap: 28, fontSize: 40, alignItems: 'baseline', ...rise(frame, T.parts + i * T.partGap, 20) }}>
                <span style={{ fontFamily: mono, fontSize: 28, color: c.lime }}>{n}</span>
                {label}
              </div>
            ))}
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
