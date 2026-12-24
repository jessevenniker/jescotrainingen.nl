import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeInOut, rise } from '../../anim';
import { Camera, Cursor, Kinetic } from '../../fx';
import { Logo } from '../../Logo';
import { c } from '../../theme';
import { Content, h1, Stage } from '../parts';

// Scène 12: afsluiting met logo, de praktische info als labels en de link, waar de cursor op klikt.
const T = { logo: 4, title: 16, chips: 36, chipGap: 5, url: 64, cursor: 92, click: 116 };

const CHIPS = ['één dagdeel', '8 tot 16 deelnemers', 'bij jullie op locatie', 'intake + meting na 4 weken'];

export const S12Slot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const underline = interpolate(frame, [T.url + 8, T.url + 26], [0, 1], { ...clamp, easing: easeInOut });
  const clicked = frame >= T.click;

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1.04], [165, 1]]}>
        <Content>
          <Logo start={T.logo} size={64} />
          <div style={{ ...h1(132), letterSpacing: '-0.05em', marginTop: 56 }}>
            <Kinetic text="AI in je werk" start={T.title} stagger={4} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 40, maxWidth: 900 }}>
            {CHIPS.map((chip, i) => {
              const s = spring({ frame: frame - (T.chips + i * T.chipGap), fps, config: { damping: 12, stiffness: 160 } });
              return (
                <span
                  key={chip}
                  style={{
                    fontSize: 30,
                    padding: '12px 24px',
                    borderRadius: 999,
                    border: `2px solid ${c.rule}`,
                    background: c.white,
                    transform: `scale(${s})`,
                    opacity: Math.min(1, s * 2),
                  }}
                >
                  {chip}
                </span>
              );
            })}
          </div>
          <div style={{ marginTop: 64, ...rise(frame, T.url, 18) }}>
            <span style={{ fontSize: 50, fontWeight: 600, letterSpacing: '-0.02em', position: 'relative', display: 'inline-block', paddingBottom: 6, color: clicked ? c.green : c.ink }}>
              jescotrainingen.nl/training
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: -4,
                  height: 12,
                  background: c.lime,
                  transform: `scaleX(${underline})`,
                  transformOrigin: 'left',
                }}
              />
              <span style={{ position: 'absolute', right: 40, top: '60%', width: 0, height: 0 }}>
                <Cursor keys={[[T.cursor, 160, 240], [T.click - 4, 0, 0], [T.click + 60, 0, 0]]} clicks={[T.click]} />
              </span>
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
