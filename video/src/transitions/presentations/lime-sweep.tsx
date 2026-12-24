/**
 * Lime Sweep: eigen Jesco-overgang (geen onderdeel van de toolkit).
 *
 * Een schuine donkergroene en lime baan veegt over het beeld en onthult de volgende scène.
 * De vorige scène zoomt licht in, de nieuwe zoomt licht uit naar normaal.
 */
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill } from 'remotion';

export type LimeSweepProps = {
  /** Kleur van de voorste baan. Default: lime #c6f36b */
  color?: string;
  /** Kleur van de achterste baan. Default: forest #183126 */
  trail?: string;
  /** Breedte van elke baan in procent van het beeld. Default: 12 */
  band?: number;
  /** Schuinte in procent. Default: 18 */
  skew?: number;
};

const LimeSweepPresentation: React.FC<TransitionPresentationComponentProps<LimeSweepProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { color = '#c6f36b', trail = '#183126', band = 12, skew = 18 } = passedProps;
  const p = presentationProgress;

  if (presentationDirection === 'exiting') {
    return <AbsoluteFill style={{ transform: `scale(${1 + 0.05 * p})` }}>{children}</AbsoluteFill>;
  }

  // L is de grens van wat al onthuld is; de twee banen lopen ervoor uit.
  const L0 = -2 * band - skew / 2;
  const L1 = 100 + skew / 2;
  const L = L0 + p * (L1 - L0);
  const poly = (a: number, b: number) =>
    `polygon(${a + skew / 2}% 0, ${b + skew / 2}% 0, ${b - skew / 2}% 100%, ${a - skew / 2}% 100%)`;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: poly(-80, L) }}>
        <AbsoluteFill style={{ transform: `scale(${1.06 - 0.06 * p})` }}>{children}</AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: trail, clipPath: poly(L, L + band) }} />
      <AbsoluteFill style={{ background: color, clipPath: poly(L + band, L + 2 * band) }} />
    </AbsoluteFill>
  );
};

export const limeSweep = (props: LimeSweepProps = {}): TransitionPresentation<LimeSweepProps> => ({
  component: LimeSweepPresentation,
  props,
});
