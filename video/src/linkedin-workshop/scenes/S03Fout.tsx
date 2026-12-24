import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeInOut, fade } from '../../anim';
import { Camera, Cursor, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, Stage, Tag } from '../parts';

// Scène 3, oefening "spot de fout": AI geeft een overtuigend antwoord met een verzonnen bron.
// Een cursor klikt op de bron, die wordt gemarkeerd en krijgt een stempel.
const T = {
  tag: 0,
  card: 4,
  bubble: 10,
  typeStart: 14,
  typeEnd: 34,
  think: 36,
  answer: 48,
  perWord: 3,
  cursor: 92,
  click: 112,
  mark: [112, 126] as const,
  stamp: 124,
  line1: 142,
  line2: 152,
};

const QUESTION = 'Hoeveel tijd bespaart AI een team?';
const PLAIN = 'Teams besparen gemiddeld 11 uur per week,'.split(' ');
const SOURCE = 'volgens onderzoek van de Universiteit Utrecht (2023).'.split(' ');

export const S03Fout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = spring({ frame: frame - T.card, fps, config: { damping: 200 } });
  const bubble = spring({ frame: frame - T.bubble, fps, config: { damping: 14 } });
  const typed = Math.round(interpolate(frame, [T.typeStart, T.typeEnd], [0, QUESTION.length], clamp));
  const mark = interpolate(frame, T.mark, [0, 100], { ...clamp, easing: easeInOut });
  const stamp = spring({ frame: frame - T.stamp, fps, config: { damping: 11, stiffness: 220 } });
  const thinking = frame >= T.think && frame < T.answer;

  const word = (w: string, i: number) => (
    <span key={i} style={{ opacity: fade(frame, T.answer + i * T.perWord, 5) }}>
      {w}{' '}
    </span>
  );

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1], [96, 1], [124, 1.16, -40, -40], [136, 1.16, -40, -40], [152, 1]]} origin="40% 50%">
        <Content>
          <Tag at={T.tag} color={c.green}>oefening · spot de fout</Tag>

          <div
            style={{
              position: 'relative',
              marginTop: 30,
              background: c.white,
              border: `2px solid ${c.rule}`,
              borderRadius: 26,
              padding: '34px 40px 40px',
              boxShadow: '0 30px 60px -30px rgba(20, 35, 27, 0.25)',
              opacity: card,
              transform: `translateY(${(1 - card) * 40}px)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  background: c.forest,
                  color: c.paper,
                  fontSize: 30,
                  padding: '14px 22px',
                  borderRadius: '20px 20px 4px 20px',
                  transform: `scale(${bubble})`,
                  transformOrigin: 'right bottom',
                  minHeight: 42,
                }}
              >
                {QUESTION.slice(0, typed)}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 20, marginTop: 30, alignItems: 'flex-start' }}>
              <span style={{ width: 40, height: 40, borderRadius: 20, background: c.lime, flexShrink: 0, marginTop: 6, opacity: fade(frame, T.think) }} />
              <div style={{ fontSize: 38, lineHeight: 1.45, minHeight: 165 }}>
                {thinking && (
                  <span style={{ display: 'inline-flex', gap: 10, paddingTop: 18 }}>
                    {[0, 1, 2].map((i) => (
                      <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: c.green, opacity: 0.3 + 0.7 * Math.max(0, Math.sin((frame - T.think) / 4 - i)) }} />
                    ))}
                  </span>
                )}
                {frame >= T.answer && (
                  <>
                    {PLAIN.map(word)}
                    <span
                      style={{
                        backgroundImage: `linear-gradient(${c.lime}, ${c.lime})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: `${mark}% 100%`,
                        padding: '0 6px',
                        margin: '0 -6px',
                      }}
                    >
                      {SOURCE.map((w, i) => word(w, PLAIN.length + i))}
                    </span>
                    {/* Ankerpunt voor de cursor, net achter de bron. */}
                    <span style={{ display: 'inline-block', position: 'relative', width: 0, height: 0 }}>
                      <Cursor keys={[[T.cursor, 260, 220], [T.click - 4, -90, -24], [T.click + 20, -90, -24], [T.click + 34, 200, 160]]} clicks={[T.click]} out={T.click + 24} />
                    </span>
                  </>
                )}
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                right: 36,
                bottom: -34,
                fontFamily: mono,
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: c.lime,
                background: c.ink,
                padding: '10px 20px',
                borderRadius: 8,
                opacity: frame >= T.stamp ? 1 : 0,
                transform: `rotate(-7deg) scale(${interpolate(stamp, [0, 1], [2.4, 1])})`,
              }}
            >
              VERZONNEN
            </div>
          </div>

          <div style={{ ...h1(84), marginTop: 80 }}>
            <Kinetic text="Klinkt overtuigend." start={T.line1} />
            <br />
            <span style={{ color: c.green }}>
              <Kinetic text="Klopt niet altijd." start={T.line2} />
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
