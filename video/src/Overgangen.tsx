import { linearTiming, TransitionSeries, type TransitionPresentation } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { rise } from './anim';
import { c, mono, sans } from './theme';
import { checkerboard, clockWipe, glitch, lightLeak, limeSweep, pixelate, rgbSplit, zoomBlur } from './transitions';

// Voorbeeldvideo om overgangen te kiezen. Geen onderdeel van een echte video.
// Elke overgang loopt van een lichte naar een donkere scène of andersom.
const HOLD = 45;

// Elke overgang heeft eigen opties; voor deze lijst maakt het type daarvan niet uit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ITEMS: { name: string; p: TransitionPresentation<any>; dur: number }[] = [
  { name: 'limeSweep()', p: limeSweep(), dur: 18 },
  { name: 'fade()', p: fade(), dur: 15 },
  { name: 'wipe()', p: wipe({ direction: 'from-right' }), dur: 15 },
  { name: 'slide()', p: slide({ direction: 'from-bottom' }), dur: 20 },
  { name: "clockWipe()", p: clockWipe(), dur: 25 },
  { name: "checkerboard({ pattern: 'diagonal' })", p: checkerboard({ pattern: 'diagonal', gridSize: 8 }), dur: 30 },
  { name: "lightLeak({ temperature: 'jesco' })", p: lightLeak({ temperature: 'jesco' }), dur: 45 },
  { name: "zoomBlur({ direction: 'in' })", p: zoomBlur({ direction: 'in' }), dur: 20 },
  { name: 'rgbSplit()', p: rgbSplit(), dur: 20 },
  { name: 'pixelate()', p: pixelate(), dur: 25 },
  { name: 'glitch()', p: glitch(), dur: 20 },
];

export const OVERGANGEN_DURATION = (ITEMS.length + 1) * HOLD;

const Card: React.FC<{ dark: boolean; title: string; next?: string }> = ({ dark, title, next }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: dark ? c.forest : c.paper,
        color: dark ? c.paper : c.ink,
        fontFamily: sans,
        padding: '96px 115px',
        justifyContent: 'center',
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 32, color: dark ? c.lime : c.green, ...rise(frame, 0, 12) }}>
        {next ? `volgende: ${next}` : 'einde'}
      </div>
      <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 24, ...rise(frame, 4, 20) }}>{title}</div>
    </AbsoluteFill>
  );
};

export const Overgangen: React.FC = () => (
  <TransitionSeries>
    {ITEMS.flatMap((item, i) => [
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={HOLD + item.dur}>
        <Card dark={i % 2 === 1} title={i === 0 ? 'Overgangen' : ITEMS[i - 1].name} next={item.name} />
      </TransitionSeries.Sequence>,
      <TransitionSeries.Transition key={`t${i}`} presentation={item.p} timing={linearTiming({ durationInFrames: item.dur })} />,
    ])}
    <TransitionSeries.Sequence durationInFrames={HOLD}>
      <Card dark={ITEMS.length % 2 === 1} title={ITEMS[ITEMS.length - 1].name} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
