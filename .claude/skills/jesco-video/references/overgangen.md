# Overgangen: opties

Overgenomen uit digitalsamba/claude-code-video-toolkit (`lib/transitions/README.md`), MIT-licentie, Copyright (c) 2024 Digital Samba. De code staat in `video/src/transitions/`.

Aanpassing voor Jesco: `lightLeak` heeft ook `temperature: 'jesco'` (lime en papier). Gebruik die in plaats van `'warm'`, `'cool'` of `'rainbow'`, want die kleuren horen niet bij de huisstijl.

Importeren vanuit `video/src/<videonaam>/Video.tsx`:

```tsx
import { linearTiming, springTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { lightLeak, clockWipe } from '../transitions';
```

## Transition Options

### glitch(options?)

```tsx
glitch({
  intensity: 0.8,      // Effect strength (0-1). Default: 0.8
  slices: 8,           // Horizontal slice count. Default: 8
  rgbShift: true,      // RGB channel separation. Default: true
  scanLines: true,     // CRT scan line overlay. Default: true
})
```

### rgbSplit(options?)

```tsx
rgbSplit({
  direction: 'horizontal',  // 'horizontal' | 'vertical' | 'diagonal'. Default: 'horizontal'
  displacement: 30,         // Max pixel offset. Default: 30
  channelBlur: true,        // Motion blur on channels. Default: true
})
```

### zoomBlur(options?)

```tsx
zoomBlur({
  direction: 'in',     // 'in' (toward viewer) | 'out' (away). Default: 'in'
  blurAmount: 20,      // Max blur pixels. Default: 20
  scaleAmount: 1.15,   // Scale multiplier. Default: 1.15
  origin: 'center',    // 'center' | 'top' | 'bottom' | 'left' | 'right'. Default: 'center'
})
```

### lightLeak(options?)

```tsx
lightLeak({
  temperature: 'warm',    // 'warm' | 'cool' | 'rainbow'. Default: 'warm'
  direction: 'right',     // 'left' | 'right' | 'top' | 'bottom' | 'center'. Default: 'right'
  intensity: 0.8,         // Overexposure strength (0-1). Default: 0.8
  flareArtifacts: true,   // Lens flare spots. Default: true
})
```

### clockWipe(options?)

```tsx
clockWipe({
  startAngle: 0,              // Starting angle in degrees. Default: 0 (12 o'clock)
  direction: 'clockwise',     // 'clockwise' | 'counterclockwise'. Default: 'clockwise'
  segments: 1,                // Number of wipe arms. Default: 1
  softEdge: true,             // Soft glow on edge. Default: true
})
```

### pixelate(options?)

```tsx
pixelate({
  maxBlockSize: 60,       // Max pixel block size. Default: 60
  gridSize: 12,           // Grid dimensions. Default: 12
  scanlines: true,        // CRT scanline overlay. Default: true
  glitchArtifacts: true,  // RGB split and glitch slices. Default: true
  randomness: 0.8,        // Block reveal randomness (0-1). Default: 0.8
})
```

### checkerboard(options?)

```tsx
checkerboard({
  gridSize: 8,                // Grid dimensions (8 = 8x8). Default: 8
  pattern: 'diagonal',        // Reveal pattern. Default: 'diagonal'
  stagger: 0.15,              // Delay between squares (0-1). Default: 0.15
  squareAnimation: 'fade',    // 'fade' | 'scale' | 'flip'. Default: 'fade'
})
```

**Available patterns:**
- `sequential` - Left-to-right, top-to-bottom
- `random` - Random order
- `diagonal` - Diagonal wave from top-left
- `alternating` - True checkerboard pattern
- `spiral` - Spiral from center outward
- `rows` - Row by row
- `columns` - Column by column
- `center-out` - Radial from center
- `corners-in` - From corners toward center

## Timing Functions

### linearTiming

Constant speed transition:

```tsx
linearTiming({ durationInFrames: 30 })  // 1 second at 30fps
```

### springTiming

Physics-based with bounce:

```tsx
springTiming({
  config: {
    damping: 200,      // Higher = less bounce
    stiffness: 100,    // Higher = snappier
    mass: 1,           // Higher = slower
  },
  durationInFrames: 45,  // Optional max duration
})
```

## Choosing Transitions

| Video Type | Recommended Transitions |
|------------|------------------------|
| **Tech/Product Demo** | `glitch`, `rgbSplit`, `slide` |
| **Corporate/Professional** | `fade`, `wipe`, `zoomBlur` |
| **Celebration/Launch** | `lightLeak`, `zoomBlur` |
| **Retro/Gaming** | `pixelate`, `glitch` |
| **Cinematic** | `lightLeak`, `fade`, `wipe` |
| **Playful/Creative** | `clockWipe`, `checkerboard`, `flip` |
| **High Energy** | `zoomBlur`, `rgbSplit`, `glitch` |
| **Structured/Grid** | `checkerboard`, `pixelate` |

## Transition Duration Guidelines

| Transition Type | Recommended Duration | Notes |
|-----------------|---------------------|-------|
| Quick cut | 10-15 frames | Fast, punchy |
| Standard | 20-30 frames | Most common |
| Dramatic | 40-60 frames | Slow reveals |
| Glitch effects | 15-25 frames | Should feel sudden |
| Light leak | 30-45 frames | Needs time to sweep |

