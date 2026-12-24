import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { clamp } from '../../anim';
import { Camera, Kinetic } from '../../fx';
import { c, sans } from '../../theme';
import { Content, Dot, DOTS, EARLY, h1, Stage, Tag } from '../parts';

// Scène 1: de haak. Snelle flitsen van de tools die teams hebben,
// daarna twaalf collega's waarvan er drie AI echt gebruiken.
const FLASH = 10;
const TOOLS: [string, string, string][] = [
  ['ChatGPT', c.paper, c.ink],
  ['Copilot', c.forest, c.paper],
  ['Gemini', c.lime, c.forest],
];
const T = {
  main: 30,
  tag: 32,
  dots: 34,
  early: 50,
  earlyGap: 6,
  line1: 70,
  line2: 104,
};

export const S01Haak: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < T.main) {
    const i = Math.min(TOOLS.length - 1, Math.floor(frame / FLASH));
    const [name, bg, fg] = TOOLS[i];
    const local = frame - i * FLASH;
    const punch = interpolate(local, [0, FLASH], [1.18, 1], clamp);
    return (
      <AbsoluteFill style={{ background: bg, color: fg, justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ ...h1(190), fontFamily: sans, transform: `scale(${punch})` }}>{name}</div>
      </AbsoluteFill>
    );
  }

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[T.main, 1.1], [180, 1]]}>
        <Content>
          <Tag at={T.tag}>jouw team</Tag>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 72px)', gap: 36, marginTop: 36 }}>
            {Array.from({ length: DOTS }, (_, i) => {
              const e = EARLY.indexOf(i);
              return <Dot key={i} frame={frame} size={72} appearAt={T.dots + i} joinAt={e >= 0 ? T.early + e * T.earlyGap : null} />;
            })}
          </div>
          <div style={{ ...h1(96), marginTop: 70 }}>
            <Kinetic text="Je team heeft de tools." start={T.line1} />
          </div>
          <div style={{ ...h1(60), color: c.green, marginTop: 24 }}>
            <Kinetic text="Maar drie collega’s gebruiken ze echt." start={T.line2} stagger={2} />
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
