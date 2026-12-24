import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, fade } from '../../anim';
import { Camera, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, line, soft, Stage, Tag } from '../parts';

// Scène 7, oefening "voor en na": links een vaag antwoord dat maar doorloopt,
// rechts een kort antwoord dat eerst de juiste vragen stelt.
const T = { tag: 0, left: 6, right: 16, leftStream: 18, rightStream: 30, line: 118 };

const BEFORE =
  'Beste collega’s, hierbij informeren wij u over het nieuwe thuiswerkbeleid, dat met ingang van de komende periode van kracht wordt. In dit beleid zijn verschillende afspraken opgenomen omtrent de frequentie, de bereikbaarheid en de verwachtingen ten aanzien van de inzet van medewerkers. Wij verzoeken u vriendelijk om kennis te nemen van de inhoud en eventuele vragen te stellen aan uw leidinggevende. Daarnaast willen wij benadrukken dat thuiswerken een gezamenlijke verantwoordelijkheid is, waarbij wederzijds vertrouwen en heldere communicatie centraal staan.'.split(' ');
const AFTER = [
  'Goed om eerst te checken. Twee vragen:',
  '1. Hoeveel dagen per week mag iedereen thuiswerken?',
  '2. Wanneer gaat het nieuwe beleid in?',
];

const Card: React.FC<{ good?: boolean; start: number; label: string; prompt: string; children: React.ReactNode }> = ({
  good,
  start,
  label,
  prompt,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - start, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: 'relative',
        height: 500,
        overflow: 'hidden',
        borderRadius: 22,
        background: c.night,
        border: `2px solid ${good ? c.lime : line}`,
        padding: '26px 28px',
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px)`,
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 22, color: good ? c.lime : soft }}>{label}</div>
      <div style={{ fontFamily: mono, fontSize: 20, color: soft, marginTop: 12, lineHeight: 1.4, paddingBottom: 16, borderBottom: `1px solid ${line}` }}>{prompt}</div>
      <div style={{ marginTop: 18, height: 330, overflow: 'hidden' }}>{children}</div>
      {!good && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 160, background: `linear-gradient(transparent, ${c.night})` }} />}
    </div>
  );
};

export const S07VoorNa: React.FC = () => {
  const frame = useCurrentFrame();
  // Het vage antwoord scrolt omhoog terwijl het doorloopt.
  const scroll = interpolate(frame, [60, 180], [0, -300], clamp);
  let w = 0;

  return (
    <Stage bg={c.forest}>
      <Camera keys={[[0, 1], [180, 1.04]]}>
        <Content>
          <Tag at={T.tag} color={soft}>oefening · voor en na</Tag>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 30 }}>
            <Card start={T.left} label="zonder opbouw" prompt="“Schrijf een mail over thuiswerken.”">
              <div style={{ fontSize: 24, lineHeight: 1.5, color: soft, transform: `translateY(${scroll}px)` }}>
                {BEFORE.map((word, i) => (
                  <span key={i} style={{ opacity: fade(frame, T.leftStream + i * 1.2, 3) }}>
                    {word}{' '}
                  </span>
                ))}
              </div>
            </Card>
            <Card good start={T.right} label="met de vijf delen" prompt="“Je bent een ervaren HR-adviseur. Mail aan ons team over…”">
              <div style={{ fontSize: 28, lineHeight: 1.45, color: c.paper }}>
                {AFTER.map((p, i) => (
                  <div key={i} style={{ marginBottom: 14, fontWeight: i === 0 ? 500 : 400 }}>
                    {p.split(' ').map((word, j) => (
                      <span key={j} style={{ opacity: fade(frame, T.rightStream + w++ * 2.5, 4) }}>
                        {word}{' '}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div style={{ ...h1(96), marginTop: 50 }}>
            <Kinetic text="Minder herschrijven." start={T.line} />
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
