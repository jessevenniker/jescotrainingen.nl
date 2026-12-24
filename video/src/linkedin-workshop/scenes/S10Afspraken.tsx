import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, easeInOut, rise } from '../../anim';
import { Camera, GridBg, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, Stage } from '../parts';

// Scène 10: de opbrengst. Een document met de eigen AI-afspraken van het team,
// regel voor regel afgevinkt.
const T = { doc: 0, rows: 26, rowGap: 20, check: 10, caption: 120 };

const RULES = [
  'Geen klantgegevens in openbare AI-tools.',
  'Feiten en bronnen check je altijd zelf.',
  'Goede prompts delen we met elkaar.',
  'Twijfel je? Vraag het een collega.',
];

const Check: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [at, at + 6], [0, 1], clamp);
  const draw = interpolate(frame, [at + 2, at + 12], [0, 1], { ...clamp, easing: easeInOut });
  return (
    <span style={{ position: 'relative', width: 44, height: 44, flexShrink: 0, borderRadius: 10, border: `3px solid ${fill > 0.5 ? c.lime : c.ink}`, background: fill > 0.5 ? c.lime : 'transparent', transform: `scale(${1 + 0.15 * interpolate(frame, [at, at + 4, at + 10], [0, 1, 0], clamp)})` }}>
      <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', left: -3, top: -3 }}>
        <path d="M11 23 L19 31 L33 14" fill="none" stroke={c.forest} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - draw)} />
      </svg>
    </span>
  );
};

export const S10Afspraken: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const doc = spring({ frame: frame - T.doc, fps, config: { damping: 20, stiffness: 80 } });

  return (
    <Stage bg={c.night}>
      <GridBg />
      <Camera keys={[[0, 1.02], [165, 1.07]]}>
        <Content style={{ alignItems: 'center' }}>
          <div style={{ perspective: 1600 }}>
            <div
              style={{
                width: 900,
                background: c.paper,
                color: c.ink,
                borderRadius: 22,
                padding: '44px 50px 50px',
                boxShadow: '0 50px 90px -40px rgba(0, 0, 0, 0.6)',
                transform: `rotateX(${(1 - doc) * 28}deg) translateY(${(1 - doc) * 120}px)`,
                transformOrigin: '50% 100%',
                opacity: Math.min(1, doc * 1.5),
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 22, color: c.muted }}>versie 1 · door het hele team</div>
              <div style={{ fontSize: 58, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 10 }}>Onze AI-afspraken</div>
              <div style={{ height: 2, background: c.rule, margin: '28px 0 30px' }} />
              <div style={{ display: 'grid', gap: 26 }}>
                {RULES.map((rule, i) => {
                  const start = T.rows + i * T.rowGap;
                  return (
                    <div key={rule} style={{ display: 'flex', gap: 24, alignItems: 'center', fontSize: 32, lineHeight: 1.3, ...rise(frame, start, 16) }}>
                      <Check at={start + T.check} />
                      {rule}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 48, fontWeight: 600, letterSpacing: '-0.025em', marginTop: 56, color: c.paper }}>
            <Kinetic text="Samen gemaakt." start={T.caption} />{' '}
            <span style={{ color: c.lime }}>
              <Kinetic text="Niet opgelegd." start={T.caption + 8} />
            </span>
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
