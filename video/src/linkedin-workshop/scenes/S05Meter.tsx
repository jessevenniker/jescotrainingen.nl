import { interpolate, useCurrentFrame } from 'remotion';
import { clamp, easeInOut, fade } from '../../anim';
import { Camera, Kinetic } from '../../fx';
import { c, mono } from '../../theme';
import { Content, h1, Stage, Tag } from '../parts';

// Scène 5, oefening "vertrouwensmeter": de naald slingert tussen te weinig en te veel
// vertrouwen en komt uit in het midden.
const T = { tag: 0, head: 6, arc: [16, 40] as const, needle: 34, zone: 96, caption: 112 };

// Hoek van de naald in graden (0 = recht omhoog). Eerst te veel, dan te weinig, dan het midden.
const SWING: [number, number][] = [
  [34, -88],
  [50, 68],
  [66, -62],
  [80, 38],
  [92, -14],
  [104, 0],
];

const W = 920;
const R = 330;
const CX = W / 2;
const CY = 370;
const pt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)] as const;
};
const arc = (from: number, to: number, r = R) => {
  const [x1, y1] = pt(from, r);
  const [x2, y2] = pt(to, r);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
};

export const S05Meter: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, T.arc, [0, 1], { ...clamp, easing: easeInOut });
  const angle = interpolate(frame, SWING.map((s) => s[0]), SWING.map((s) => s[1]), { ...clamp, easing: easeInOut });
  const needleIn = fade(frame, T.needle, 8);
  const zone = fade(frame, T.zone, 12);
  const [nx, ny] = pt(angle, R - 40);
  const near = (target: number) => interpolate(Math.abs(angle - target), [0, 30], [1, 0], clamp) * needleIn;
  const lenArc = Math.PI * R;

  const label = (text: string, target: number, style: React.CSSProperties) => {
    const on = near(target) > 0.5;
    return (
      <div style={{ position: 'absolute', fontFamily: mono, fontSize: 28, color: on ? c.ink : c.muted, fontWeight: on ? 500 : 400, opacity: fade(frame, T.arc[0] + 10, 12), ...style }}>
        {text}
      </div>
    );
  };

  return (
    <Stage bg={c.paper}>
      <Camera keys={[[0, 1], [150, 1.05]]}>
        <Content>
          <Tag at={T.tag} color={c.green}>oefening · de vertrouwensmeter</Tag>
          <div style={{ ...h1(66), marginTop: 26 }}>
            <Kinetic text="Hoeveel vertrouw jij dit antwoord?" start={T.head} stagger={2} />
          </div>

          <div style={{ position: 'relative', width: W, height: 420, marginTop: 30 }}>
            <svg width={W} height={420} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <path d={arc(-90, 90)} fill="none" stroke={c.rule} strokeWidth={30} strokeLinecap="round" strokeDasharray={lenArc} strokeDashoffset={lenArc * (1 - draw)} />
              <path d={arc(-20, 20)} fill="none" stroke={c.lime} strokeWidth={30} opacity={zone} />
              {[-90, -45, 0, 45, 90].map((d) => {
                const [x1, y1] = pt(d, R - 34);
                const [x2, y2] = pt(d, R - 52);
                return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.rule} strokeWidth={4} opacity={draw} />;
              })}
              <line x1={CX} y1={CY} x2={nx} y2={ny} stroke={c.forest} strokeWidth={10} strokeLinecap="round" opacity={needleIn} />
              <circle cx={CX} cy={CY} r={22} fill={c.forest} opacity={needleIn} />
              <circle cx={CX} cy={CY} r={8} fill={c.lime} opacity={needleIn} />
            </svg>
            {label('te weinig', -80, { left: CX - R - 70, top: CY + 30 })}
            {label('te veel', 80, { left: CX + R - 40, top: CY + 30 })}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: CY - R - 70,
                textAlign: 'center',
                fontFamily: mono,
                fontSize: 30,
                fontWeight: 500,
                color: zone > 0.5 ? c.green : c.muted,
                opacity: fade(frame, T.arc[0] + 14, 12),
              }}
            >
              kritisch
            </div>
          </div>

          <div style={{ fontSize: 44, fontWeight: 500, color: c.ink2, marginTop: 10 }}>
            <Kinetic text="Niet méér vertrouwen. Het juiste." start={T.caption} stagger={2} />
          </div>
        </Content>
      </Camera>
    </Stage>
  );
};
