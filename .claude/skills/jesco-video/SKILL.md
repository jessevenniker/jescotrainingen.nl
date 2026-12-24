---
name: jesco-video
description: Maakt geanimeerde video's in de huisstijl van Jesco Trainingen met Remotion, in de map video/. Gebruik dit bij elke vraag om een video, animatie, explainer, promo, social-clip (LinkedIn, Reels, Shorts), intro/outro of een losse scène te maken, aan te passen of te renderen, ook als Remotion niet genoemd wordt.
---

# Jesco-video

Video's worden gemaakt met Remotion (React) in `video/`. Er is al een afgeronde video als voorbeeld: de AI-workshopvideo (`src/Video.tsx` met `src/scenes/Scene1–4`). Bekijk die scènes voordat je een nieuwe bouwt: zo ziet de stijl eruit.

## Projectopbouw

```
video/
  src/
    Root.tsx          alle composities (Studio toont deze)
    theme.ts          kleuren (c), lettertypes (sans, mono)
    anim.ts           clamp, ease, easeInOut, fade(), rise()
    fx.tsx            moderne bouwstenen: Kinetic, Camera, Grain, GridBg, Cursor (zie "Levendig maken")
    Logo.tsx          logo dat zich opbouwt, <Logo start={frame} size={64} />
    transitions/      extra overgangen (uit de video-toolkit, MIT)
    Overgangen.tsx    voorbeeldvideo met alle overgangen (map "Hulpmiddelen" in Studio)
    Video.tsx + scenes/   de AI-workshopvideo
  public/             afbeeldingen, audio (via staticFile())
  out/                renders (staat in .gitignore)
```

Standaard: 30 fps, 1920×1080. Frames = seconden × 30.

## Werkwijze

1. **Brief.** Haal uit de vraag: doel, kijker, kanaal en formaat, lengte, kernboodschap. Vraag alleen wat echt ontbreekt. Standaard: 16:9, 30–60 seconden, Nederlands.
   Feiten over de training (duur, groepsgrootte, prijs, opbouw van het dagdeel, URL's) haal je van de website, niet uit je hoofd: `src/data/site.ts`, de teksten in `src/views/Training.astro` en de routes in `src/i18n/routes.mjs` (trainingspagina: `jescotrainingen.nl/training`).
2. **Draaiboek.** Schrijf per scène: wat er gebeurt, de tekst in beeld en de duur in seconden en frames. Laat dit kort aan Jesse zien en bouw daarna direct door, tenzij hij om akkoord vroeg.
3. **Bouwen.** Nieuwe video's krijgen een eigen map: `src/<videonaam>/` met `Video.tsx`, `parts.tsx` en `scenes/`. Registreer ze in `Root.tsx` in een `<Folder name="<videonaam>">`, met een compositie voor de hele video en een per scène. Hergebruik `theme.ts`, `anim.ts` en `Logo.tsx`. Kopieer ze niet.
   - `parts.tsx` bevat wat alleen deze video deelt: formaat (`SQUARE = { fps, width, height }`), marge, kopstijl en onderdelen die in meerdere scènes terugkomen.
   - `Video.tsx` exporteert `SCENES` (duur per scène), de overgangsduren en `DURATION`, zodat `Root.tsx` die kan gebruiken.
   - Compositie-ID's moeten in het hele project uniek zijn en mogen alleen letters, cijfers en streepjes bevatten. Geef scènes een korte prefix, bijv. `LI-1-Haak`.
   - Voorbeeld: `src/linkedin-workshop/` (LinkedIn-aankondiging, 1:1, 60 s, 12 scènes). Daar staat `SCENES` als lijst met `id`, component, duur, `dark` en `chapter`; `Root.tsx` registreert ze met een `map`. Kopieer die opzet voor video's met veel scènes.
   - Gaat de video over de training, laat dan echte inhoud zien (oefeningen, voorbeelden, de opbrengst), niet alleen kopjes. De uitgewerkte training staat in `src/linkedin-workshop/TRAINING.md`.
4. **Bekijken.** Start Studio met `preview_start` met de naam `video-studio` (poort 3010, uit `.claude/launch.json`) en open `http://localhost:3010/<CompositieId>`. Controleer losse momenten met een still:
   `npx remotion still <CompositieId> <scratchpad>/f120.png --frame=120 --scale=0.4`
   en bekijk het beeld. Check vooral het einde van elke scène (alle tekst staat dan in beeld) en het midden van elke overgang. Het startframe van scène n in de hele video is de som van de vorige scènes min de overgangen ertussen.
   Bij veel momenten tegelijk is dit sneller: render een preview op halve grootte (`npx remotion render <Id> <scratchpad>/preview.mp4 --scale=0.5`), haal per moment een beeld eruit met `npx remotion ffmpeg -ss <seconden> -i preview.mp4 -frames:v 1 f.png`, en plak ze met Python (PIL) in een overzichtsvel van 3×2. De ffmpeg van Remotion kent de filters `select` en `hstack` niet.
5. **Renderen.** Als de video bedoeld is om te plaatsen (LinkedIn, website, mail) of als Jesse om het bestand vraagt. Gaat het om een schets of één scène, dan alleen de preview. Voeg twee scripts toe aan `video/package.json`: `"render:<naam>": "remotion render <Id> out/<naam>.mp4"` en `"poster:<naam>": "remotion still <Id> out/<naam>-poster.jpg --frame=<mooi moment>"`. Een video van 30 seconden rendert in ongeveer 20 seconden.

Na het bouwen: draai `npx tsc -p .` in `video/`. Dat moet foutloos zijn.

## Huisstijl

Kleuren staan in `theme.ts` en zijn dezelfde als op de website:

| Token | Gebruik |
|---|---|
| `c.paper` | standaard achtergrond (licht) |
| `c.ink`, `c.ink2`, `c.muted` | tekst: kop, lopende tekst, bijzaken/labels |
| `c.green` | nadruk in tekst, tweede regel van een kop |
| `c.forest`, `c.night` | donkere scènes en vlakken |
| `c.lime` | **alleen als accent**: markering, onderstreping, actieve staat, cursor op donker. Nooit als vlak achter lange tekst. |
| `c.white`, `c.rule` | kaarten en hun rand |

Typografie (bij 1920×1080):
- Grote kop: `sans`, 104px, gewicht 600, `letterSpacing: '-0.03em'`, `lineHeight: 1.05`. Vaak twee regels, de tweede in `c.green`.
- Tekst: 35–58px, gewicht 400–500.
- Labels: `mono`, 32px, kleine letters (bijv. "hoe AI denkt").
- Bronnen/voetnoten: `mono`, 24px, `c.muted`.
- Marge: `padding: '96px 115px'`.

Toon: Nederlands, kort, concreet, eerlijk. Geen hype en geen uitroeptekens. Een zin als "Klinkt overtuigend. Klopt niet altijd." is de toon. Noem bronnen als je een feit of onderzoek laat zien.

Een video eindigt met een afsluitscène: `Logo`, een korte kop, eventueel een regel met praktische info en `jescotrainingen.nl` met een lime onderstreping die inschuift (zie `Scene4Team.tsx`).

## Animatieregels

- Zet bovenaan elke scène een `T`-object met alle tijden in frames. Bijsturen gaat dan op één plek.
- Animeer alleen met `useCurrentFrame()` en `interpolate()`/`spring()`. CSS-`transition` en `animation` werken niet in een render.
- Gebruik `fade(frame, start, dur)` voor opkomen en `rise(frame, start, afstand)` voor tekst die opkomt en omhoog schuift. Zet bij eigen `interpolate`-aanroepen altijd `clamp`.
- `spring({ frame: frame - start, fps, config: { damping: 200 } })` voor kaarten die rustig binnenkomen.
- Patronen die al bestaan en die je kunt hergebruiken:
  - typemachine met knipperende cursor (Scene1, Scene3),
  - woord-voor-woord tekst (Scene1 `Word`),
  - lime markering die over tekst veegt (Scene1, `backgroundSize` van 0 naar 100%),
  - balkjes die groeien met cijfers die meetellen (Scene2),
  - stip die over een schaal beweegt (Scene2),
  - raster van stippen dat oplicht (Scene4),
  - onderstreping die inschuift (Scene4).
- Eén idee per scène. Laat tekst lang genoeg staan: ongeveer 1 seconde plus 1 seconde per 3 woorden.
- Rustig tempo: opkomen in 10–16 frames, 8–12 frames tussen elementen.

## Levendig maken

Statische kaartjes met tekst die alleen invaagt, voelen basic. Zorg dat er in elke scène iets beweegt en dat de kijker iets ziet gebeuren. De bouwstenen staan in `src/fx.tsx`:

- `<Kinetic text="..." start={f} stagger={3} />`: woorden springen één voor één uit een masker omhoog. Gebruik het voor alle grote koppen in plaats van `rise()`.
- `<Camera keys={[[0, 1.06], [150, 1]]} origin="40% 50%">`: langzaam in- of uitzoomen over de scène, of inzoomen op een detail (`[frame, schaal, x, y]`). Zet een camera om de inhoud van elke scène, niet om de achtergrond.
- `<Cursor keys={[[f, x, y], ...]} clicks={[f]} out={f} />`: een muis die beweegt en klikt, met een lime ring. Zet hem in een `<span style={{ position: 'relative', width: 0, height: 0 }}>` direct naast het element waarop hij klikt, dan klopt de positie altijd.
- `<GridBg />`: bewegend raster op donkere scènes. `<Grain />`: lichte filmkorrel over de hele video.

Wat goed werkt (zie `src/linkedin-workshop/scenes/`):
- **Een interface nadoen**: chatvenster met getypte vraag, denkpuntjes en een antwoord dat woord voor woord verschijnt (S03); een promptvak dat zich vult (S06); twee antwoorden naast elkaar (S07).
- **Iets laten gebeuren**: de cursor klikt, iets wordt gemarkeerd, er komt een stempel op (S03); kaartjes vliegen in een boog naar een stapel (S09); vinkjes worden getekend (S10).
- **Data die leeft**: balken die groeien terwijl de cijfers meetellen (S04); een meter waarvan de naald heen en weer slingert (S05).
- **Snelle opening**: drie flitsen van 10 frames in wisselende kleuren voordat het verhaal begint (S01).
- **Een doorlopende laag** over meerdere scènes (`Chrome.tsx`): een klok die door het dagdeel loopt en een voortgangsbalk. Die kleurt mee met lichte en donkere scènes. Dat geeft een lange video samenhang.
- Wissel lichte (`paper`) en donkere (`forest`, `night`) scènes af.

Veren (`spring`): `damping: 200` voor rustig, `damping: 12–16` voor iets dat even doorveert (labels, stempels, kaartjes). Een stempel: schaal van 2,4 naar 1 met `damping: 11`.

## Overgangen

Overgangen tussen scènes gaan met `TransitionSeries` (zie `src/Video.tsx`). Let op: een overgang laat twee scènes overlappen. Totale duur = som van de scènes − som van de overgangen.

Officiële overgangen importeer je uit `@remotion/transitions/<naam>`, de extra overgangen uit `./transitions` (of `../transitions` vanuit een submap).

| Overgang | Past bij Jesco? | Frames |
|---|---|---|
| `limeSweep()` | ja, de Jesco-overgang: schuine donkergroene en lime baan | 18 |
| `fade()` | ja, standaard tussen twee lichte scènes | 15 |
| `wipe({ direction })` | ja, van licht naar donker of andersom | 15 |
| `slide({ direction })` | ja, voor een volgende stap | 15–20 |
| `clockWipe()` | soms, voor iets met tijd | 25 |
| `checkerboard({ pattern: 'diagonal' })` | soms, bij opbouw van een team/groep | 30 |
| `lightLeak({ temperature: 'jesco' })` | ja, voor een positief moment of de afsluiting | 45 |
| `zoomBlur()` | spaarzaam, voor één krachtig moment | 20 |
| `glitch()`, `rgbSplit()`, `pixelate()` | alleen bewust, bijv. als AI iets fout doet | 20–25 |

Bekijk ze allemaal in de compositie `Overgangen`. Opties per overgang: `references/overgangen.md`.

## Andere formaten

| Kanaal | Formaat | Aanpassing |
|---|---|---|
| Website, LinkedIn, presentatie | 1920×1080 (16:9) | standaard |
| LinkedIn-feed, Instagram | 1080×1080 (1:1) | marge 80px, kop 88px |
| Reels, Shorts, TikTok | 1080×1920 (9:16) | marge 80px, kop 96px, tekst in het midden houden (boven en onder valt weg achter knoppen) |

Maak dan een aparte compositie met eigen `width`/`height`. Gebruik geen schaal-trucjes op de 16:9-versie.

Voor social media (LinkedIn, Instagram):
- De video speelt zonder geluid. De tekst in beeld moet het hele verhaal vertellen.
- Pak de kijker in de eerste 2 seconden met iets herkenbaars uit hun eigen team, niet met het logo. Het logo komt aan het eind.
- Zet de inhoud verticaal in het midden (`justifyContent: 'center'`).
- Een opbouw die werkt: herkenning → probleem → wat de training doet → resultaat → afsluiting met link.

## Media en geluid

- Bestanden in `video/public/`, ophalen met `staticFile('naam.png')`.
- Afbeelding: `<Img src={staticFile(...)} />` uit `remotion`.
- Audio: `<Audio src={staticFile(...)} />` uit `remotion`. Muziek zachter zetten met `volume={0.3}`.
- Voor voice-over of AI-muziek bestaat nog niets in dit project. De toolkit waar deze skill op gebaseerd is (github.com/digitalsamba/claude-code-video-toolkit) heeft daar tools voor (Qwen3-TTS, ElevenLabs, ACE-Step). Bespreek dat eerst met Jesse: het vraagt een account en kost geld.

## Valkuilen

- De melding "Your macOS version is older than macOS 15" bij renderen is alleen een waarschuwing. Renderen werkt.
- Lettertypes laden via `@remotion/google-fonts` in `theme.ts`. Voeg een nieuw gewicht daar toe, anders valt het terug op een standaardletter.
- Nieuwe `@remotion/*`-pakketten installeer je met `npx remotion add <pakket>`, zodat de versie gelijk blijft (nu 4.0.539).
- Wijzigt Jesse zelf iets in een scène tussendoor, ga er dan van uit dat dat bewust was.
- Een overgang mag de vorige scène niet verkleinen of verschuiven: dan zie je zwarte randen. Vergroot hem liever een beetje (zie `lime-sweep.tsx`).
- Elementen buiten `Stage`/`Content` (zoals een volledig scherm in een `AbsoluteFill`) krijgen niet vanzelf de huisletter. Zet dan `fontFamily: sans` erbij.
- Lange tekst in een vak dat scrolt: geef het tekstdeel een eigen vak met vaste hoogte en `overflow: 'hidden'`, anders schuift het over de rest van de kaart.
- Na het verwijderen of hernoemen van bestanden kan Studio een oude foutmelding in de console laten staan. Herlaad de pagina en kijk of de compositie zelf goed laadt.
- Remotion is gratis voor bedrijven met maximaal 3 mensen. Groeit Jesco daarboven, dan is een licentie nodig (remotion.dev/license).

## Naslag

- `references/overgangen.md`: alle opties van de extra overgangen.
- `references/remotion-api.md`: Remotion-API (hooks, interpolate, spring, Sequence, media, renderen). Uit de video-toolkit, MIT-licentie.
- Actuele Remotion-documentatie: https://www.remotion.dev/docs
