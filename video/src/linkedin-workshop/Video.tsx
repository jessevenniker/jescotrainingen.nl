import { linearTiming, TransitionSeries, type TransitionPresentation } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { AbsoluteFill, Easing } from 'remotion';
import { Grain } from '../fx';
import { lightLeak, limeSweep } from '../transitions';
import { Chrome } from './Chrome';
import { S01Haak } from './scenes/S01Haak';
import { S02Titel } from './scenes/S02Titel';
import { S03Fout } from './scenes/S03Fout';
import { S04Woord } from './scenes/S04Woord';
import { S05Meter } from './scenes/S05Meter';
import { S06Prompt } from './scenes/S06Prompt';
import { S07VoorNa } from './scenes/S07VoorNa';
import { S08Taken } from './scenes/S08Taken';
import { S09Sorteren } from './scenes/S09Sorteren';
import { S10Afspraken } from './scenes/S10Afspraken';
import { S11Team } from './scenes/S11Team';
import { S12Slot } from './scenes/S12Slot';

// LinkedIn-aankondiging van de AI-training: ongeveer een minuut, vierkant, zonder geluid.
// Inhoud: zie TRAINING.md. Elke scène is een oefening of onderdeel uit het dagdeel.
//
// dark = donkere achtergrond (voor de kleur van de klok en balk), chapter = deel van het dagdeel (0 = geen).
export const SCENES = [
  { id: 'LI-01-Haak', C: S01Haak, dur: 180, dark: 0, chapter: 0 },
  { id: 'LI-02-Titel', C: S02Titel, dur: 105, dark: 1, chapter: 0 },
  { id: 'LI-03-Fout', C: S03Fout, dur: 210, dark: 0, chapter: 1 },
  { id: 'LI-04-Woord', C: S04Woord, dur: 180, dark: 1, chapter: 1 },
  { id: 'LI-05-Meter', C: S05Meter, dur: 150, dark: 0, chapter: 1 },
  { id: 'LI-06-Prompt', C: S06Prompt, dur: 210, dark: 1, chapter: 2 },
  { id: 'LI-07-VoorNa', C: S07VoorNa, dur: 180, dark: 1, chapter: 2 },
  { id: 'LI-08-Taken', C: S08Taken, dur: 120, dark: 0, chapter: 2 },
  { id: 'LI-09-Sorteren', C: S09Sorteren, dur: 180, dark: 0, chapter: 3 },
  { id: 'LI-10-Afspraken', C: S10Afspraken, dur: 165, dark: 1, chapter: 3 },
  { id: 'LI-11-Team', C: S11Team, dur: 150, dark: 0, chapter: 0 },
  { id: 'LI-12-Slot', C: S12Slot, dur: 165, dark: 0, chapter: 0 },
];

// Overgang na elke scène (behalve de laatste).
const sweep = { p: limeSweep(), dur: 18 };
const push = (direction: 'from-right' | 'from-bottom') => ({ p: slide({ direction }), dur: 14 });
// Elke overgang heeft eigen opties; voor deze lijst maakt het type daarvan niet uit.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TRANSITIONS: { p: TransitionPresentation<any>; dur: number }[] = [
  sweep, // haak → titel
  sweep, // titel → spot de fout
  push('from-right'), // → het volgende woord
  sweep, // → vertrouwensmeter
  sweep, // → vijf delen
  push('from-right'), // → voor en na
  sweep, // → eigen taken
  sweep, // → wat mag erin
  push('from-bottom'), // → afspraken
  sweep, // → team
  { p: lightLeak({ temperature: 'jesco' }), dur: 30 }, // → slot
];

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const STARTS = SCENES.map((_, i) => sum(SCENES.slice(0, i).map((s) => s.dur)) - sum(TRANSITIONS.slice(0, i).map((t) => t.dur)));
export const DURATION = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].dur;

const timing = (frames: number) => linearTiming({ durationInFrames: frames, easing: Easing.inOut(Easing.cubic) });

export const LinkedInWorkshop: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      {SCENES.flatMap(({ id, C, dur }, i) => {
        const items = [
          <TransitionSeries.Sequence key={id} durationInFrames={dur}>
            <C />
          </TransitionSeries.Sequence>,
        ];
        const t = TRANSITIONS[i];
        if (t) items.push(<TransitionSeries.Transition key={`${id}-t`} presentation={t.p} timing={timing(t.dur)} />);
        return items;
      })}
    </TransitionSeries>
    <Chrome
      starts={STARTS}
      durs={SCENES.map((s) => s.dur)}
      trs={TRANSITIONS.map((t) => t.dur)}
      dark={SCENES.map((s) => s.dark)}
      chapter={SCENES.map((s) => s.chapter)}
    />
    <Grain />
  </AbsoluteFill>
);
