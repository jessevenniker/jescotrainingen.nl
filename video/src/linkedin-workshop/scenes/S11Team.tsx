import { useCurrentFrame } from 'remotion';
import { Camera, Kinetic } from '../../fx';
import { c } from '../../theme';
import { Content, Dot, DOTS, EARLY, h1, Stage, Tag } from '../parts';

// Scène 11: dezelfde twaalf collega's als in scène 1. Nu sluit de rest aan, als een golf
// vanuit de drie die al meededen. Eén blijft leeg: niet iedereen is meteen om, en dat is eerlijk.
const T = { tag: 0, wave: 10, step: 5, line1: 56, line2: 66 };
const EMPTY = 5;
const COLS = 6;

// Volgorde: hoe dichter bij een van de eerste drie, hoe eerder.
const dist = (a: number, b: number) => Math.hypot((a % COLS) - (b % COLS), Math.floor(a / COLS) - Math.floor(b / COLS));
const ORDER = Array.from({ length: DOTS }, (_, i) => i)
  .filter((i) => !EARLY.includes(i) && i !== EMPTY)
  .sort((a, b) => Math.min(...EARLY.map((e) => dist(a, e))) - Math.min(...EARLY.map((e) => dist(b, e))) || a - b);

export const S11Team: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1.08], [150, 1]]}>
        <Content>
          <Tag at={T.tag}>jouw team, na het dagdeel</Tag>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 72px)', gap: 36, marginTop: 36 }}>
            {Array.from({ length: DOTS }, (_, i) => {
              const o = ORDER.indexOf(i);
              const joinAt = EARLY.includes(i) ? -40 : o >= 0 ? T.wave + o * T.step : null;
              return <Dot key={i} frame={frame} size={72} appearAt={-40} joinAt={joinAt} />;
            })}
          </div>
          <div style={{ ...h1(96), marginTop: 70 }}>
            <Kinetic text="Zodat AI geen hobby" start={T.line1} />
            <br />
            <span style={{ color: c.green }}>
              <Kinetic text="van een paar mensen blijft." start={T.line2} />
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
