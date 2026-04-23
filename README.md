# Ayoob Geo

**A Google Earth for music.** An interactive 3D globe that lets you explore the
world's musical cultures across seven historical eras — spin to a region,
scrub the time dial, and hear what that place sounded like.

![status](https://img.shields.io/badge/status-actively%20maintained-brightgreen)
![stack](https://img.shields.io/badge/stack-Next.js%2015%20%2B%20Tone.js-blue)

## What it is

Ayoob Geo is a personal side-project — an open exploration of how cultural
and historical data can be made audible. Pan a real satellite-textured Earth,
move between 22 cultural regions, and travel through seven eras of music
history. The audio responds to where you are on the globe and what century
you're scrubbed to.

It is **not a commercial product and not a claim of musicological
authority.** It's a sketchpad for cultural data visualisation — a doorway,
not a destination.

## What's in it

- **22 cultural regions.** Each has its own instruments, scale system, and
  rhythmic patterns defined in `src/lib/culturalData.ts` (e.g. Arabic maqam
  with quarter-tone detuning, Javanese slendro's non-12-TET intervals,
  Carnatic raga ornamentation, West African polyrhythm, Andean pentatonics).
- **7 historical eras.** Ancient (pre-500 CE) → Classical → Medieval →
  Renaissance → Industrial → Modern → Contemporary. Each era adjusts
  tempo, reverb, layer count, and whether electronic textures blend in.
- **Proximity-weighted blending.** As you move across the globe, the
  engine computes geodesic distance to all regions and fades voices in
  and out — so borders sound like gradients, not hard cuts.
- **Time-travel flick.** A fast horizontal drag on the globe (≥600°/sec)
  triggers an era change with a visual warp, on a 2.5s cooldown.
- **Save compositions (optional).** If Firebase is configured, your
  routes through space and time can be saved and browsed.

## How it works

- **Globe** — [`react-globe.gl`](https://github.com/vasturiano/react-globe.gl),
  dynamically imported with `ssr: false`. Earth, topology, and night-sky
  textures are pulled from the `three-globe` CDN.
  (`src/components/globe/CulturalGlobe.tsx`)
- **Audio engine** — A singleton `CulturalSonicEngine` built on
  [Tone.js](https://tonejs.github.io). Different synth classes for different
  instrument families: `PluckSynth` for plucked strings, `MetalSynth` for
  metallophones, `AMSynth` for drones, `MembraneSynth` for drums.
  Tone is lazy-imported to avoid SSR issues; audio starts on user click
  (Web Audio API requirement).
  (`src/components/audio/CulturalSonicEngine.ts`)
- **Region data** — Hand-authored in `src/lib/culturalData.ts` with
  approximate polygon overlays in `src/lib/regionGeoJSON.ts`.
- **UI** — Next.js 15 App Router, React 19, Tailwind, GSAP.
  `/play` is the main experience; `/about` explains the mappings and
  lists all 22 regions; `/compositions` browses saved routes.

## Controls

| Action | What it does |
| --- | --- |
| Drag / spin globe | Move between cultural regions |
| Time dial (right panel) | Scrub between the 7 eras |
| ↑ / → | Advance one era |
| ↓ / ← | Go back one era |
| Fast horizontal flick | Trigger time-travel warp |
| Space | Play / pause audio |

## Running it locally

Requires Node 20+.

```bash
npm install
cp .env.local.example .env.local   # only needed for Firebase features
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Activate
Audio** (browsers block Web Audio until a user gesture).

### Firebase (optional)

Saving and browsing compositions requires a Firebase project. The rest of
the app — the globe, the audio, the eras — works without any keys.

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Firestore** and (optionally) **Authentication**.
3. Fill the `NEXT_PUBLIC_FIREBASE_*` variables in `.env.local` (see
   `.env.local.example`).
4. Deploy rules: `firebase deploy --only firestore:rules`.

Without Firebase configured, the API routes return a `warning: "Firebase
not configured"` response and the app skips the save/browse features.

## Running tests

```bash
npm test          # single run (Vitest)
npm run test:watch
```

Tests cover the region-proximity detection, cultural data integrity,
sonic engine behaviour, API validation, and time-period transitions.

## Status

Actively maintained as an occasional side-project. Things that work:
globe rendering, regional audio with blending, all 7 era adaptations,
the time-travel flick, keyboard controls, the about page with all 22
regions, and the Firestore compositions API (when configured).

Honest caveats:
- The musical mappings are **deliberately simplified**. Real Arabic
  maqam, Javanese gamelan, Hindustani raga (and every other tradition
  in the list) are vastly richer than what can be synthesized from
  a handful of Tone.js voices in real time. Treat this as an
  interactive sketch, not a teaching tool.
- Region boundaries are approximated polygons, not political or
  ethnomusicological borders.
- Globe textures load from a public CDN; first load may be slow.

## Stack

Next.js 15 · React 19 · TypeScript · react-globe.gl / three-globe ·
Tone.js · GSAP · Tailwind · Firebase (optional) · Vitest.

## Why

Built on personal time out of curiosity about what cultural and
historical data sounds like when you can fly over it. Published
openly as an invitation to explore — and as a reminder to go listen
to the *real* music of every place the globe takes you.
