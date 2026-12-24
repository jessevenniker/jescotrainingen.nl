import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeInOut, fade } from '../../anim';
import { Camera, GridBg, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, line, soft, Stage, Tag } from '../parts';

// Scène 4: waarom AI zo overtuigend klinkt. Het kiest het meest waarschijnlijke woord.
const T = { tag: 0, sentence: 6, bars: 24, barGap: 7, barGrow: 26, pick: 78, line1: 108, line2: 124 };

const CANDIDATES = [
  { word: 'duidelijk', p: 0.41 },
  { word: 'helder', p: 0.27 },
  { word: 'goed', p: 0.18 },
  { word: 'af', p: 0.06 },
];

export const S04Woord: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pick = spring({ frame: frame - T.pick, fps, config: { damping: 13 } });
  const picked = frame >= T.pick;
  const blink = !picked && Math.floor(frame / 8) % 2 === 0;

  return (
    <Stage bg={c.night}>
      <GridBg />
      <Camera keys={[[0, 1.04], [180, 1]]}>
        <Content>
          <Tag at={T.tag} color={soft}>waarom gebeurt dat?</Tag>

          <div style={{ ...h1(76), marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 22, whiteSpace: 'nowrap' }}>
            <Kinetic text="Dit rapport is" start={T.sentence} />
            <span
              style={{
                display: 'inline-block',
                minWidth: 330,
                borderBottom: `5px ${picked ? 'solid' : 'dashed'} ${c.lime}`,
                color: c.lime,
                height: 86,
              }}
            >
              {picked ? (
                <span style={{ display: 'inline-block', transform: `translateY(${(1 - pick) * 60}px) scale(${0.6 + 0.4 * pick})`, transformOrigin: 'left bottom', opacity: Math.min(1, pick * 2) }}>
                  {CANDIDATES[0].word}
                </span>
              ) : (
                <span style={{ display: 'inline-block', width: 5, height: 70, background: blink ? c.lime : 'transparent', marginLeft: 6 }} />
              )}
            </span>
          </div>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: '200px 1fr 90px', gap: '22px 24px', alignItems: 'center', fontFamily: mono, fontSize: 30 }}>
            {CANDIDATES.map((cand, i) => {
              const start = T.bars + i * T.barGap;
              const grow = interpolate(frame, [start, start + T.barGrow], [0, 1], { ...clamp, easing: easeInOut });
              const top = i === 0;
              const dim = top ? 1 : interpolate(frame, [T.pick, T.pick + 12], [1, 0.35], clamp);
              // Het gekozen woord "vliegt" omhoog uit de lijst.
              const lift = top ? interpolate(frame, [T.pick - 4, T.pick + 8], [0, 1], clamp) : 0;
              return (
                <div key={cand.word} style={{ display: 'contents' }}>
                  <span style={{ color: top ? c.paper : soft, opacity: fade(frame, start, 8) * dim * (1 - lift * 0.6), transform: `translateY(${-lift * 30}px)` }}>{cand.word}</span>
                  <span style={{ height: 22, position: 'relative', opacity: dim }}>
                    <span style={{ position: 'absolute', inset: 0, background: line, opacity: 0.4 }} />
                    <span style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: `${(cand.p / CANDIDATES[0].p) * 100 * grow}%`, background: top ? c.lime : line }} />
                  </span>
                  <span style={{ color: top ? c.lime : soft, opacity: fade(frame, start, 8) * dim, textAlign: 'right' }}>{(cand.p * grow).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          <div style={{ ...h1(56), marginTop: 70, letterSpacing: '-0.025em' }}>
            <Kinetic text="AI kiest het waarschijnlijkste woord." start={T.line1} stagger={2} />
            <br />
            <span style={{ color: c.lime }}>
              <Kinetic text="Niet het ware." start={T.line2} />
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
