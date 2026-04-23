// ─────────────────────────────────────────────────────────────────────────────
// TERRASONICS v2 — Cultural Data
// 22 regions × 7 time periods with instruments, scales, and rhythmic patterns
// ─────────────────────────────────────────────────────────────────────────────

export type TimePeriodId =
  | 'ancient'
  | 'classical'
  | 'medieval'
  | 'renaissance'
  | 'industrial'
  | 'modern'
  | 'contemporary'

export interface TimePeriod {
  id: TimePeriodId
  name: string
  yearRange: string
  description: string
  color: string
  /** Multiplier for tempo (1 = base, <1 = slower, >1 = faster) */
  tempoMultiplier: number
  /** How many instrument layers are active */
  layerCount: number
  /** Whether to blend in electronic elements */
  hasElectronic: boolean
  /** Reverb decay in seconds */
  reverbDecay: number
}

export const TIME_PERIODS: TimePeriod[] = [
  {
    id: 'ancient',
    name: 'Ancient',
    yearRange: 'Before 500 CE',
    description: 'Earliest instruments, ritual music, oral traditions',
    color: '#8B4513',
    tempoMultiplier: 0.7,
    layerCount: 1,
    hasElectronic: false,
    reverbDecay: 6,
  },
  {
    id: 'classical',
    name: 'Classical',
    yearRange: '500–1200 CE',
    description: 'Silk Road exchange, Islamic Golden Age, Tang Dynasty, Gregorian chant',
    color: '#C4832A',
    tempoMultiplier: 0.85,
    layerCount: 2,
    hasElectronic: false,
    reverbDecay: 4,
  },
  {
    id: 'medieval',
    name: 'Medieval',
    yearRange: '1200–1500 CE',
    description: 'Troubadours, Mongol empire, court music traditions',
    color: '#6B7C5E',
    tempoMultiplier: 0.9,
    layerCount: 2,
    hasElectronic: false,
    reverbDecay: 3.5,
  },
  {
    id: 'renaissance',
    name: 'Renaissance',
    yearRange: '1500–1750 CE',
    description: 'Colonial exchange, Baroque, Ottoman classical, Mughal courts',
    color: '#7C5CBF',
    tempoMultiplier: 1.0,
    layerCount: 3,
    hasElectronic: false,
    reverbDecay: 2.5,
  },
  {
    id: 'industrial',
    name: 'Industrial',
    yearRange: '1750–1900 CE',
    description: 'Orchestral, field recordings begin, global trade of instruments',
    color: '#4A6D8C',
    tempoMultiplier: 1.1,
    layerCount: 4,
    hasElectronic: false,
    reverbDecay: 2,
  },
  {
    id: 'modern',
    name: 'Modern',
    yearRange: '1900–1960',
    description: 'Jazz, recording technology, radio, global fusion begins',
    color: '#2E8B57',
    tempoMultiplier: 1.2,
    layerCount: 3,
    hasElectronic: false,
    reverbDecay: 1.5,
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    yearRange: '1960–Present',
    description: 'Electronic, hip-hop, K-pop, global digital fusion',
    color: '#00F0FF',
    tempoMultiplier: 1.3,
    layerCount: 4,
    hasElectronic: true,
    reverbDecay: 1.2,
  },
]

export type ScaleType =
  | 'pentatonic'
  | 'major'
  | 'minor'
  | 'maqamBayati'
  | 'maqamHijaz'
  | 'ragaBhairav'
  | 'ragaYaman'
  | 'phrygian'
  | 'blues'
  | 'slendro'
  | 'dorian'
  | 'inScale'
  | 'mixolydian'
  | 'droneOpen'
  | 'carnaticKharaharapriya'

/** Semitone intervals from root (can include microtonal detuning via floats) */
export const SCALES: Record<ScaleType, number[]> = {
  pentatonic: [0, 2, 4, 7, 9],
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  maqamBayati: [0, 1.5, 3, 5, 7, 8, 10], // quarter-tone second
  maqamHijaz: [0, 1, 4, 5, 7, 8, 10],    // augmented second
  ragaBhairav: [0, 1, 4, 5, 7, 8, 11],
  ragaYaman: [0, 2, 4, 6, 7, 9, 11],     // Lydian-like
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  blues: [0, 3, 5, 6, 7, 10],
  slendro: [0, 2.4, 4.8, 7.2, 9.6],      // non-12TET Javanese
  dorian: [0, 2, 3, 5, 7, 9, 10],
  inScale: [0, 1, 5, 7, 8],              // Japanese In scale
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  droneOpen: [0, 7, 12, 19],             // Open perfect fifths
  carnaticKharaharapriya: [0, 2, 3, 5, 7, 9, 10], // Dorian-like Carnatic
}

export type SynthType =
  | 'pluck'    // PluckSynth — string instruments
  | 'fm'       // FMSynth — bright strings, metallophones
  | 'am'       // AMSynth — drones, tanpura
  | 'membrane' // MembraneSynth — drums
  | 'metal'    // MetalSynth — gongs, bells, metallophones
  | 'noise'    // NoiseSynth — percussion textures
  | 'sine'     // Synth(sine) — flutes, winds
  | 'triangle' // Synth(triangle) — soft winds

export interface InstrumentDef {
  name: string
  synth: SynthType
  role: 'melody' | 'harmony' | 'rhythm' | 'drone'
}

export interface RegionTimePeriodData {
  /** Primary instrument(s) active for this era */
  instruments: InstrumentDef[]
  /** Historical note for the UI */
  eraNote: string
  /** Base tempo in BPM */
  bpm: number
}

export interface CulturalRegion {
  id: string
  name: string
  /** Geographic center for proximity detection */
  lat: number
  lng: number
  /** Approximate radius in degrees for region detection */
  radius: number
  /** CSS color for the region overlay */
  color: string
  /** All available instruments for this region */
  instruments: string[]
  /** Primary scale type */
  scale: ScaleType
  /** Rhythm descriptor */
  rhythm: string
  /** Root note in MIDI (60 = C4) */
  rootNote: number
  /** Data per time period */
  timePeriodData: Record<TimePeriodId, RegionTimePeriodData>
}

// ─────────────────────────────────────────────────────────────────────────────
// THE 22 CULTURAL REGIONS
// ─────────────────────────────────────────────────────────────────────────────

export const CULTURAL_REGIONS: CulturalRegion[] = [
  // ── EAST ASIA ──────────────────────────────────────────────────────────────
  {
    id: 'china',
    name: 'China',
    lat: 35,
    lng: 105,
    radius: 20,
    color: 'rgba(220, 38, 38, 0.35)',
    instruments: ['Erhu', 'Pipa', 'Guzheng', 'Dizi', 'Guqin'],
    scale: 'pentatonic',
    rhythm: 'Moderate 4/4',
    rootNote: 62, // D4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Guqin', synth: 'pluck', role: 'melody' }],
        eraNote: 'Ritual bronze bells and guqin in Zhou Dynasty courts',
        bpm: 72,
      },
      classical: {
        instruments: [
          { name: 'Pipa', synth: 'pluck', role: 'melody' },
          { name: 'Dizi', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Tang Dynasty court music — the pinnacle of classical Chinese arts',
        bpm: 80,
      },
      medieval: {
        instruments: [
          { name: 'Erhu', synth: 'fm', role: 'melody' },
          { name: 'Pipa', synth: 'pluck', role: 'harmony' },
        ],
        eraNote: 'Song Dynasty refinement of literati music traditions',
        bpm: 84,
      },
      renaissance: {
        instruments: [
          { name: 'Erhu', synth: 'fm', role: 'melody' },
          { name: 'Guzheng', synth: 'pluck', role: 'harmony' },
          { name: 'Dizi', synth: 'sine', role: 'rhythm' },
        ],
        eraNote: 'Ming Dynasty ensemble music and opera traditions',
        bpm: 88,
      },
      industrial: {
        instruments: [
          { name: 'Erhu', synth: 'fm', role: 'melody' },
          { name: 'Guzheng', synth: 'pluck', role: 'harmony' },
          { name: 'Pipa', synth: 'pluck', role: 'rhythm' },
          { name: 'Dizi', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Qing Dynasty opera and regional folk traditions flourish',
        bpm: 92,
      },
      modern: {
        instruments: [
          { name: 'Erhu', synth: 'fm', role: 'melody' },
          { name: 'Guzheng', synth: 'pluck', role: 'harmony' },
          { name: 'Percussion', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Nationalistic orchestration of traditional instruments',
        bpm: 96,
      },
      contemporary: {
        instruments: [
          { name: 'Electric Erhu', synth: 'fm', role: 'melody' },
          { name: 'Guzheng', synth: 'pluck', role: 'harmony' },
          { name: 'Electronic', synth: 'fm', role: 'rhythm' },
          { name: 'Synth Pad', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Contemporary fusion of traditional instruments with electronic production',
        bpm: 110,
      },
    },
  },

  {
    id: 'japan',
    name: 'Japan',
    lat: 36,
    lng: 138,
    radius: 8,
    color: 'rgba(239, 68, 68, 0.35)',
    instruments: ['Koto', 'Shakuhachi', 'Shamisen', 'Biwa', 'Taiko'],
    scale: 'inScale',
    rhythm: 'Flexible rubato / Ma spacing',
    rootNote: 64, // E4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Kagura flute', synth: 'sine', role: 'melody' }],
        eraNote: 'Shinto ritual music — sparse, ceremonial',
        bpm: 60,
      },
      classical: {
        instruments: [
          { name: 'Biwa', synth: 'pluck', role: 'melody' },
          { name: 'Shakuhachi', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Heian court music (Gagaku) — elegant and slow',
        bpm: 65,
      },
      medieval: {
        instruments: [
          { name: 'Shakuhachi', synth: 'sine', role: 'melody' },
          { name: 'Koto', synth: 'pluck', role: 'harmony' },
        ],
        eraNote: 'Zen Buddhist influence, honkyoku flute tradition',
        bpm: 68,
      },
      renaissance: {
        instruments: [
          { name: 'Shamisen', synth: 'pluck', role: 'melody' },
          { name: 'Koto', synth: 'pluck', role: 'harmony' },
          { name: 'Shakuhachi', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Edo period — Kabuki, Bunraku, urban shamisen culture',
        bpm: 80,
      },
      industrial: {
        instruments: [
          { name: 'Shamisen', synth: 'pluck', role: 'melody' },
          { name: 'Koto', synth: 'pluck', role: 'harmony' },
          { name: 'Taiko', synth: 'membrane', role: 'rhythm' },
          { name: 'Shakuhachi', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Meiji era — preserving tradition amid modernization',
        bpm: 85,
      },
      modern: {
        instruments: [
          { name: 'Koto', synth: 'pluck', role: 'melody' },
          { name: 'Shakuhachi', synth: 'sine', role: 'harmony' },
          { name: 'Taiko', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Sankyoku ensembles and new koto compositions',
        bpm: 88,
      },
      contemporary: {
        instruments: [
          { name: 'Electric Koto', synth: 'pluck', role: 'melody' },
          { name: 'Shakuhachi', synth: 'sine', role: 'harmony' },
          { name: 'Taiko', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'fm', role: 'drone' },
        ],
        eraNote: 'J-pop, game music, and neo-traditional fusion',
        bpm: 120,
      },
    },
  },

  {
    id: 'korea',
    name: 'Korea',
    lat: 37,
    lng: 127,
    radius: 7,
    color: 'rgba(248, 113, 113, 0.35)',
    instruments: ['Gayageum', 'Daegeum', 'Haegeum', 'Janggu', 'Piri'],
    scale: 'pentatonic',
    rhythm: 'Jangdan patterns (12/8, 9/8)',
    rootNote: 60, // C4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Piri', synth: 'triangle', role: 'melody' }],
        eraNote: 'Three Kingdoms ritual music',
        bpm: 70,
      },
      classical: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Daegeum', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Goryeo court music — Aak (ceremonial) tradition',
        bpm: 76,
      },
      medieval: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Haegeum', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'Joseon court ensembles and folk jeongganbo notation',
        bpm: 80,
      },
      renaissance: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Daegeum', synth: 'sine', role: 'harmony' },
          { name: 'Janggu', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Jeongganbo notation enables complex compositions',
        bpm: 84,
      },
      industrial: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Haegeum', synth: 'fm', role: 'harmony' },
          { name: 'Janggu', synth: 'membrane', role: 'rhythm' },
          { name: 'Piri', synth: 'triangle', role: 'drone' },
        ],
        eraNote: 'Jeongak and Minsokak traditions coexist',
        bpm: 90,
      },
      modern: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Daegeum', synth: 'sine', role: 'harmony' },
          { name: 'Janggu', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Pansori, sinawi improvisations and gugak preservation',
        bpm: 96,
      },
      contemporary: {
        instruments: [
          { name: 'Gayageum', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Pad', synth: 'am', role: 'drone' },
        ],
        eraNote: 'K-pop global dominance, fusion of gugak and electronic production',
        bpm: 128,
      },
    },
  },

  // ── SOUTH ASIA ─────────────────────────────────────────────────────────────
  {
    id: 'india_north',
    name: 'North India',
    lat: 28,
    lng: 77,
    radius: 15,
    color: 'rgba(234, 88, 12, 0.35)',
    instruments: ['Sitar', 'Tabla', 'Sarangi', 'Bansuri', 'Tanpura'],
    scale: 'ragaBhairav',
    rhythm: 'Teental (16 beats)',
    rootNote: 60, // C4 (Sa)
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Veena', synth: 'pluck', role: 'melody' }],
        eraNote: 'Vedic chanting, early vina traditions',
        bpm: 60,
      },
      classical: {
        instruments: [
          { name: 'Vina', synth: 'pluck', role: 'melody' },
          { name: 'Mridanga', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Gandharva Veda and Natyashastra codify raga theory',
        bpm: 72,
      },
      medieval: {
        instruments: [
          { name: 'Sitar', synth: 'pluck', role: 'melody' },
          { name: 'Tabla', synth: 'membrane', role: 'rhythm' },
          { name: 'Tanpura', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Delhi Sultanate brings Persian influence; dhrupad flourishes',
        bpm: 76,
      },
      renaissance: {
        instruments: [
          { name: 'Sitar', synth: 'pluck', role: 'melody' },
          { name: 'Tabla', synth: 'membrane', role: 'rhythm' },
          { name: 'Sarangi', synth: 'fm', role: 'harmony' },
          { name: 'Tanpura', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Mughal court music — Akbar patronizes Tansen, Hindustani forms crystallize',
        bpm: 80,
      },
      industrial: {
        instruments: [
          { name: 'Sitar', synth: 'pluck', role: 'melody' },
          { name: 'Tabla', synth: 'membrane', role: 'rhythm' },
          { name: 'Bansuri', synth: 'sine', role: 'harmony' },
          { name: 'Tanpura', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Khyal style develops, gharana (school) system established',
        bpm: 84,
      },
      modern: {
        instruments: [
          { name: 'Sitar', synth: 'pluck', role: 'melody' },
          { name: 'Tabla', synth: 'membrane', role: 'rhythm' },
          { name: 'Sarangi', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'Radio broadcasts, Ravi Shankar brings ragas to the world',
        bpm: 88,
      },
      contemporary: {
        instruments: [
          { name: 'Sitar', synth: 'pluck', role: 'melody' },
          { name: 'Tabla', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Pad', synth: 'am', role: 'drone' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'Bollywood fusion, raga-jazz, and contemporary classical crossover',
        bpm: 100,
      },
    },
  },

  {
    id: 'india_south',
    name: 'South India',
    lat: 11,
    lng: 78,
    radius: 12,
    color: 'rgba(251, 146, 60, 0.35)',
    instruments: ['Veena', 'Mridangam', 'Violin', 'Gottuvadyam', 'Nagaswaram'],
    scale: 'carnaticKharaharapriya',
    rhythm: 'Adi tala (8 beats)',
    rootNote: 55, // G3 (Sa)
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Veena', synth: 'pluck', role: 'melody' }],
        eraNote: 'Sangam literature describes elaborate musical traditions',
        bpm: 64,
      },
      classical: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Temple music traditions, devadasi system',
        bpm: 72,
      },
      medieval: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
          { name: 'Gottuvadyam', synth: 'pluck', role: 'harmony' },
        ],
        eraNote: 'Vijayanagara empire supports vast temple music traditions',
        bpm: 76,
      },
      renaissance: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
          { name: 'Nagaswaram', synth: 'triangle', role: 'harmony' },
          { name: 'Drone', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Carnatic system crystallizes: Trinity of tyagaraja, muthuswami, syama',
        bpm: 80,
      },
      industrial: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Tambura', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Violin adopted into Carnatic music; concert tradition formalizes',
        bpm: 84,
      },
      modern: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'MS Subbalakshmi brings Carnatic to global stages',
        bpm: 92,
      },
      contemporary: {
        instruments: [
          { name: 'Veena', synth: 'pluck', role: 'melody' },
          { name: 'Mridangam', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Drone', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Carnatic jazz fusion, film music, and global concerts',
        bpm: 96,
      },
    },
  },

  // ── SOUTHEAST ASIA ─────────────────────────────────────────────────────────
  {
    id: 'indonesia',
    name: 'Indonesia',
    lat: -5,
    lng: 120,
    radius: 15,
    color: 'rgba(245, 158, 11, 0.35)',
    instruments: ['Gamelan gongs', 'Saron', 'Kendang', 'Suling', 'Rebab'],
    scale: 'slendro',
    rhythm: 'Colotomic interlocking cycles',
    rootNote: 60,
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Bronze Gong', synth: 'metal', role: 'melody' }],
        eraNote: 'Early Hindu-Buddhist bronze casting traditions',
        bpm: 72,
      },
      classical: {
        instruments: [
          { name: 'Gong Ageng', synth: 'metal', role: 'drone' },
          { name: 'Saron', synth: 'metal', role: 'melody' },
        ],
        eraNote: 'Majapahit empire gamelan traditions documented in reliefs',
        bpm: 76,
      },
      medieval: {
        instruments: [
          { name: 'Gong', synth: 'metal', role: 'drone' },
          { name: 'Saron', synth: 'metal', role: 'melody' },
          { name: 'Kendang', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Islamic courts adopt and transform Hindu gamelan traditions',
        bpm: 80,
      },
      renaissance: {
        instruments: [
          { name: 'Gong Ageng', synth: 'metal', role: 'drone' },
          { name: 'Saron', synth: 'metal', role: 'melody' },
          { name: 'Bonang', synth: 'metal', role: 'harmony' },
          { name: 'Kendang', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Mataram Sultanate — gamelan reaches its classical form',
        bpm: 84,
      },
      industrial: {
        instruments: [
          { name: 'Full Gamelan', synth: 'metal', role: 'melody' },
          { name: 'Bonang', synth: 'metal', role: 'harmony' },
          { name: 'Kendang', synth: 'membrane', role: 'rhythm' },
          { name: 'Gong', synth: 'metal', role: 'drone' },
        ],
        eraNote: 'Dutch colonial period preserves and documents gamelan traditions',
        bpm: 88,
      },
      modern: {
        instruments: [
          { name: 'Saron', synth: 'metal', role: 'melody' },
          { name: 'Bonang', synth: 'metal', role: 'harmony' },
          { name: 'Kendang', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Colin McPhee documents Balinese gamelan; global interest grows',
        bpm: 92,
      },
      contemporary: {
        instruments: [
          { name: 'Gamelan', synth: 'metal', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Gong', synth: 'metal', role: 'drone' },
        ],
        eraNote: 'Gamelan fusion, electro-gamelan, dangdut, and global music education',
        bpm: 100,
      },
    },
  },

  {
    id: 'thailand',
    name: 'Thailand & SE Asia',
    lat: 15,
    lng: 101,
    radius: 10,
    color: 'rgba(252, 211, 77, 0.35)',
    instruments: ['Ranat ek', 'Khim', 'Saw Duang', 'Khlui', 'Ching'],
    scale: 'pentatonic',
    rhythm: 'Moderate compound meters',
    rootNote: 62, // D4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Pi', synth: 'triangle', role: 'melody' }],
        eraNote: 'Dvaravati and early Mon-Khmer ritual music',
        bpm: 76,
      },
      classical: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Ching', synth: 'metal', role: 'rhythm' },
        ],
        eraNote: 'Khmer-influenced Piphat ensembles at Ayutthaya court',
        bpm: 84,
      },
      medieval: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Khong Wong', synth: 'metal', role: 'harmony' },
          { name: 'Taphon', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Sukhothai kingdom — Thai musical identity emerges',
        bpm: 88,
      },
      renaissance: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Khim', synth: 'metal', role: 'harmony' },
          { name: 'Taphon', synth: 'membrane', role: 'rhythm' },
          { name: 'Khlui', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Royal Siamese orchestras formalize Piphat and Mahori',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Khim', synth: 'metal', role: 'harmony' },
          { name: 'Saw Duang', synth: 'fm', role: 'harmony' },
          { name: 'Taphon', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Rattanakosin classical music preserved in royal traditions',
        bpm: 96,
      },
      modern: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Khim', synth: 'metal', role: 'harmony' },
          { name: 'Taphon', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Luuk thung and molam folk forms become popular',
        bpm: 100,
      },
      contemporary: {
        instruments: [
          { name: 'Ranat ek', synth: 'metal', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'T-pop and electronic music alongside preservation of classical forms',
        bpm: 118,
      },
    },
  },

  // ── CENTRAL ASIA ───────────────────────────────────────────────────────────
  {
    id: 'central_asia',
    name: 'Mongolia & Central Asia',
    lat: 46,
    lng: 103,
    radius: 18,
    color: 'rgba(132, 204, 22, 0.35)',
    instruments: ['Morin khuur', 'Tovshuur', 'Tsuur', 'Yatga', 'Dombra'],
    scale: 'pentatonic',
    rhythm: 'Horse-gait rhythms, free meter',
    rootNote: 55, // G3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Tsuur', synth: 'sine', role: 'melody' }],
        eraNote: 'Nomadic steppe ritual instruments, earliest throat singing',
        bpm: 64,
      },
      classical: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Throat singing', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Silk Road networks bring musical exchange across steppes',
        bpm: 70,
      },
      medieval: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Tovshuur', synth: 'pluck', role: 'harmony' },
          { name: 'Throat singing', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Mongol Empire spreads Central Asian music from China to Persia',
        bpm: 80,
      },
      renaissance: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Yatga', synth: 'pluck', role: 'harmony' },
          { name: 'Skin drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Throat singing', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Post-Mongol court traditions across Central Asian khanates',
        bpm: 84,
      },
      industrial: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Dombra', synth: 'pluck', role: 'harmony' },
          { name: 'Drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Throat singing', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Russian colonization creates new pressures on nomadic traditions',
        bpm: 88,
      },
      modern: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Dombra', synth: 'pluck', role: 'harmony' },
          { name: 'Frame drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Soviet era folk ensembles standardize and preserve traditions',
        bpm: 92,
      },
      contemporary: {
        instruments: [
          { name: 'Morin khuur', synth: 'fm', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Throat Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Mongolian throat singing goes viral, fusion with rock and electronic',
        bpm: 108,
      },
    },
  },

  // ── MIDDLE EAST ────────────────────────────────────────────────────────────
  {
    id: 'arab_world',
    name: 'Arab World',
    lat: 25,
    lng: 45,
    radius: 15,
    color: 'rgba(16, 185, 129, 0.35)',
    instruments: ['Oud', 'Qanun', 'Ney', 'Riq', 'Darbuka'],
    scale: 'maqamBayati',
    rhythm: 'Complex odd meters, maqsoum 4/4',
    rootNote: 62, // D4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Lyre', synth: 'pluck', role: 'melody' }],
        eraNote: 'Ancient Mesopotamian lyres and early ney traditions',
        bpm: 72,
      },
      classical: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Ney', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Islamic Golden Age — Al-Kindi and Al-Farabi write music theory',
        bpm: 80,
      },
      medieval: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Qanun', synth: 'pluck', role: 'harmony' },
          { name: 'Riq', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Abbasid Caliphate — maqam system fully developed',
        bpm: 84,
      },
      renaissance: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Qanun', synth: 'pluck', role: 'harmony' },
          { name: 'Ney', synth: 'sine', role: 'drone' },
          { name: 'Darbuka', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Ottoman classical music incorporates Arab maqamat',
        bpm: 88,
      },
      industrial: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Qanun', synth: 'pluck', role: 'harmony' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Darbuka', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Nahda renaissance — Cairo becomes musical capital of Arab world',
        bpm: 92,
      },
      modern: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Qanun', synth: 'pluck', role: 'harmony' },
          { name: 'Percussion', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Om Kalthoum and Fairuz — Arab golden age of song',
        bpm: 96,
      },
      contemporary: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Synth Qanun', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Arab pop, mahraganat, and fusion of maqam with electronic music',
        bpm: 110,
      },
    },
  },

  {
    id: 'persia',
    name: 'Persia / Iran',
    lat: 32,
    lng: 53,
    radius: 12,
    color: 'rgba(5, 150, 105, 0.35)',
    instruments: ['Tar', 'Santur', 'Kamancheh', 'Ney', 'Tombak'],
    scale: 'ragaBhairav', // Closest Western approximation to Shur dastgah
    rhythm: '6/8 patterns, free avaz sections',
    rootNote: 64, // E4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Chang harp', synth: 'pluck', role: 'melody' }],
        eraNote: 'Achaemenid court harps and early Zoroastrian ritual music',
        bpm: 68,
      },
      classical: {
        instruments: [
          { name: 'Barbat (proto-oud)', synth: 'pluck', role: 'melody' },
          { name: 'Ney', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Sassanid music — Barbod creates the 7 royal modes',
        bpm: 76,
      },
      medieval: {
        instruments: [
          { name: 'Tar', synth: 'pluck', role: 'melody' },
          { name: 'Santur', synth: 'metal', role: 'harmony' },
          { name: 'Tombak', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Post-Islamic Persian classical music — Rumi\'s sama spiritual practice',
        bpm: 80,
      },
      renaissance: {
        instruments: [
          { name: 'Tar', synth: 'pluck', role: 'melody' },
          { name: 'Santur', synth: 'metal', role: 'harmony' },
          { name: 'Ney', synth: 'sine', role: 'drone' },
          { name: 'Tombak', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Safavid court music at Isfahan — peak Persian classical era',
        bpm: 84,
      },
      industrial: {
        instruments: [
          { name: 'Tar', synth: 'pluck', role: 'melody' },
          { name: 'Santur', synth: 'metal', role: 'harmony' },
          { name: 'Kamancheh', synth: 'fm', role: 'harmony' },
          { name: 'Tombak', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Qajar period — Radif (repertoire) codified by Mirza Abdollah',
        bpm: 88,
      },
      modern: {
        instruments: [
          { name: 'Tar', synth: 'pluck', role: 'melody' },
          { name: 'Santur', synth: 'metal', role: 'harmony' },
          { name: 'Tombak', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Golha radio programs — Persian classical reaches mass audience',
        bpm: 92,
      },
      contemporary: {
        instruments: [
          { name: 'Tar', synth: 'pluck', role: 'melody' },
          { name: 'Electronic Santur', synth: 'fm', role: 'harmony' },
          { name: 'Electronic', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Iranian fusion, diaspora music, and underground electronic scenes',
        bpm: 104,
      },
    },
  },

  {
    id: 'turkey',
    name: 'Turkey',
    lat: 39,
    lng: 35,
    radius: 10,
    color: 'rgba(52, 211, 153, 0.35)',
    instruments: ['Bağlama', 'Kemençe', 'Ney', 'Kanun', 'Davul'],
    scale: 'maqamHijaz',
    rhythm: '9/8 and 7/8 aksak meters',
    rootNote: 60, // C4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Davul', synth: 'membrane', role: 'rhythm' }],
        eraNote: 'Early Turkic shamanic drum traditions',
        bpm: 80,
      },
      classical: {
        instruments: [
          { name: 'Kopuz', synth: 'pluck', role: 'melody' },
          { name: 'Ney', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Seljuk court — Sufi music, whirling dervishes begin',
        bpm: 80,
      },
      medieval: {
        instruments: [
          { name: 'Bağlama', synth: 'pluck', role: 'melody' },
          { name: 'Kemençe', synth: 'fm', role: 'harmony' },
          { name: 'Davul', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Ottoman Empire emerges — military mehter music evolves',
        bpm: 88,
      },
      renaissance: {
        instruments: [
          { name: 'Bağlama', synth: 'pluck', role: 'melody' },
          { name: 'Kanun', synth: 'pluck', role: 'harmony' },
          { name: 'Ney', synth: 'sine', role: 'drone' },
          { name: 'Davul', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Ottoman classical music — Hammamizade Ismail Dede Efendi',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Bağlama', synth: 'pluck', role: 'melody' },
          { name: 'Kemençe', synth: 'fm', role: 'harmony' },
          { name: 'Kanun', synth: 'pluck', role: 'harmony' },
          { name: 'Davul', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Tanzimat reforms — Western instruments enter Ottoman music',
        bpm: 96,
      },
      modern: {
        instruments: [
          { name: 'Bağlama', synth: 'pluck', role: 'melody' },
          { name: 'Kemençe', synth: 'fm', role: 'harmony' },
          { name: 'Davul-Zurna', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Anatolian folk music revival, arabesk genre emerges',
        bpm: 100,
      },
      contemporary: {
        instruments: [
          { name: 'Electric Bağlama', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Turkish pop, protest folk (Özgün müzik), and fusion genres',
        bpm: 112,
      },
    },
  },

  // ── AFRICA ─────────────────────────────────────────────────────────────────
  {
    id: 'west_africa',
    name: 'West Africa',
    lat: 12,
    lng: -5,
    radius: 15,
    color: 'rgba(249, 115, 22, 0.35)',
    instruments: ['Djembe', 'Kora', 'Balafon', 'Talking drum', 'Ngoni'],
    scale: 'pentatonic',
    rhythm: 'Complex polyrhythm 6/8+4/4, clave',
    rootNote: 57, // A3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Djembe', synth: 'membrane', role: 'rhythm' }],
        eraNote: 'Ancient drum communication and ritual music',
        bpm: 96,
      },
      classical: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Djembe', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Mali Empire — griot tradition, Sundiata Keita epic songs',
        bpm: 100,
      },
      medieval: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Balafon', synth: 'metal', role: 'harmony' },
          { name: 'Djembe', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Songhai Empire — griot schools and jali oral histories',
        bpm: 104,
      },
      renaissance: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Balafon', synth: 'metal', role: 'harmony' },
          { name: 'Ngoni', synth: 'pluck', role: 'harmony' },
          { name: 'Djembe', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Trade routes spread instruments across West African kingdoms',
        bpm: 108,
      },
      industrial: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Balafon', synth: 'metal', role: 'harmony' },
          { name: 'Talking drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Djembe', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Colonial disruption; music becomes resistance and identity',
        bpm: 112,
      },
      modern: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Balafon', synth: 'metal', role: 'harmony' },
          { name: 'Djembe', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Highlife, Afrobeat origins — Fela Kuti\'s revolutionary vision',
        bpm: 116,
      },
      contemporary: {
        instruments: [
          { name: 'Kora', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Afrobeats', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Bass', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Afrobeats global domination — Burna Boy, Wizkid, Afrofusion',
        bpm: 120,
      },
    },
  },

  {
    id: 'east_africa',
    name: 'East Africa',
    lat: -1,
    lng: 37,
    radius: 12,
    color: 'rgba(234, 179, 8, 0.35)',
    instruments: ['Nyatiti', 'Marimba', 'Kalimba', 'Taarab violin', 'Ngoma drum'],
    scale: 'pentatonic',
    rhythm: 'Call-and-response, 4/4 and 6/8',
    rootNote: 55, // G3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Ngoma', synth: 'membrane', role: 'rhythm' }],
        eraNote: 'Ancient coastal city-states and Great Rift Valley rhythms',
        bpm: 88,
      },
      classical: {
        instruments: [
          { name: 'Nyatiti', synth: 'pluck', role: 'melody' },
          { name: 'Ngoma', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Swahili coast trade brings Arabic, Indian influences',
        bpm: 92,
      },
      medieval: {
        instruments: [
          { name: 'Nyatiti', synth: 'pluck', role: 'melody' },
          { name: 'Marimba', synth: 'metal', role: 'harmony' },
          { name: 'Ngoma', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Swahili culture peak — Kilwa Kisiwani trade empire',
        bpm: 96,
      },
      renaissance: {
        instruments: [
          { name: 'Nyatiti', synth: 'pluck', role: 'melody' },
          { name: 'Kalimba', synth: 'pluck', role: 'harmony' },
          { name: 'Marimba', synth: 'metal', role: 'harmony' },
          { name: 'Ngoma', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Ethiopian highlanders, Great Lakes kingdoms with royal drums',
        bpm: 100,
      },
      industrial: {
        instruments: [
          { name: 'Nyatiti', synth: 'pluck', role: 'melody' },
          { name: 'Marimba', synth: 'metal', role: 'harmony' },
          { name: 'Taarab violin', synth: 'fm', role: 'harmony' },
          { name: 'Ngoma', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Taarab music develops on Zanzibar — fusion of Arab, Indian, African',
        bpm: 104,
      },
      modern: {
        instruments: [
          { name: 'Nyatiti', synth: 'pluck', role: 'melody' },
          { name: 'Marimba', synth: 'metal', role: 'harmony' },
          { name: 'Ngoma', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Benga (Kenya), chakacha dance music, Ethiopian jazz (Ethio-jazz)',
        bpm: 108,
      },
      contemporary: {
        instruments: [
          { name: 'Kalimba', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Afropop, genge, bongo flava — East African music goes global',
        bpm: 114,
      },
    },
  },

  {
    id: 'north_africa',
    name: 'North Africa',
    lat: 30,
    lng: 5,
    radius: 12,
    color: 'rgba(253, 224, 71, 0.35)',
    instruments: ['Sintir', 'Bendir', 'Gimbri', 'Oud', 'Gasba flute'],
    scale: 'maqamBayati',
    rhythm: 'Gnawa trance rhythms, chaabi',
    rootNote: 60, // C4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Aulos (Berber)', synth: 'triangle', role: 'melody' }],
        eraNote: 'Ancient Berber ritual music, Carthaginian traditions',
        bpm: 80,
      },
      classical: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Bendir', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Aghlabid and Fatimid courts bring Islamic musical refinement',
        bpm: 84,
      },
      medieval: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Sintir', synth: 'pluck', role: 'harmony' },
          { name: 'Bendir', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Gnawa brotherhood brings sub-Saharan ritual music to Maghreb',
        bpm: 88,
      },
      renaissance: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Gimbri', synth: 'pluck', role: 'harmony' },
          { name: 'Sintir', synth: 'pluck', role: 'drone' },
          { name: 'Bendir', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Andalusian refugees bring muwashshah poetry-music to Maghreb',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Oud', synth: 'pluck', role: 'melody' },
          { name: 'Sintir', synth: 'pluck', role: 'harmony' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Bendir', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'French colonial era — chaabi music emerges as popular Algerian form',
        bpm: 96,
      },
      modern: {
        instruments: [
          { name: 'Gimbri', synth: 'pluck', role: 'melody' },
          { name: 'Sintir', synth: 'pluck', role: 'harmony' },
          { name: 'Bendir', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Gnawa festivals, malhun poetry music, raï emerges',
        bpm: 100,
      },
      contemporary: {
        instruments: [
          { name: 'Gimbri', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Gnawa Drone', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Gnawa fusion, electro-chaabi, raï pop — Khaled and global success',
        bpm: 110,
      },
    },
  },

  {
    id: 'southern_africa',
    name: 'Southern Africa',
    lat: -25,
    lng: 25,
    radius: 15,
    color: 'rgba(251, 191, 36, 0.35)',
    instruments: ['Mbira', 'Uhadi', 'Vuvuzela', 'Nguni drums', 'Hosho'],
    scale: 'pentatonic',
    rhythm: 'Interlocking mbira patterns',
    rootNote: 57, // A3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Mbira', synth: 'metal', role: 'melody' }],
        eraNote: 'Ancient mbira communication with ancestors, Shona people',
        bpm: 88,
      },
      classical: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Hosho', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Great Zimbabwe — royal mbira ceremonies',
        bpm: 92,
      },
      medieval: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Uhadi', synth: 'pluck', role: 'harmony' },
          { name: 'Nguni drums', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Mutapa Empire mbira ceremonies and ancestor veneration',
        bpm: 96,
      },
      renaissance: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Uhadi', synth: 'pluck', role: 'harmony' },
          { name: 'Hosho', synth: 'noise', role: 'rhythm' },
          { name: 'Voice drone', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Zulu kingdom formation — amahubo praise songs and dance',
        bpm: 100,
      },
      industrial: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Uhadi', synth: 'pluck', role: 'harmony' },
          { name: 'Nguni drums', synth: 'membrane', role: 'rhythm' },
          { name: 'Voice', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Colonial disruption; mine workers develop isicathamiya',
        bpm: 104,
      },
      modern: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Guitar', synth: 'pluck', role: 'harmony' },
          { name: 'Drums', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Township jive, kwela pennywhistle, Ladysmith Black Mambazo',
        bpm: 108,
      },
      contemporary: {
        instruments: [
          { name: 'Mbira', synth: 'metal', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Amapiano, gqom, Afro-house — South Africa defines global dance music',
        bpm: 115,
      },
    },
  },

  // ── EUROPE ─────────────────────────────────────────────────────────────────
  {
    id: 'western_europe',
    name: 'Western Europe',
    lat: 48,
    lng: 8,
    radius: 12,
    color: 'rgba(59, 130, 246, 0.35)',
    instruments: ['Violin', 'Piano', 'Flute', 'Cello', 'Harpsichord'],
    scale: 'major',
    rhythm: '3/4 waltz, 4/4 march',
    rootNote: 60, // C4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Lyre', synth: 'pluck', role: 'melody' }],
        eraNote: 'Ancient Greek aulos and kithara traditions',
        bpm: 76,
      },
      classical: {
        instruments: [
          { name: 'Lute', synth: 'pluck', role: 'melody' },
          { name: 'Flute', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Gregorian chant, troubadour songs, Notre Dame polyphony',
        bpm: 80,
      },
      medieval: {
        instruments: [
          { name: 'Lute', synth: 'pluck', role: 'melody' },
          { name: 'Viol', synth: 'fm', role: 'harmony' },
          { name: 'Frame drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Gothic motets, Ars Nova — revolutionary rhythmic complexity',
        bpm: 84,
      },
      renaissance: {
        instruments: [
          { name: 'Harpsichord', synth: 'pluck', role: 'melody' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Lute', synth: 'pluck', role: 'harmony' },
          { name: 'Drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Baroque era — Bach, Handel, Vivaldi. Counterpoint perfected',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Piano', synth: 'pluck', role: 'melody' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Cello', synth: 'fm', role: 'harmony' },
          { name: 'Orchestra', synth: 'fm', role: 'rhythm' },
        ],
        eraNote: 'Beethoven, Mozart, Brahms — classical and romantic orchestras',
        bpm: 100,
      },
      modern: {
        instruments: [
          { name: 'Piano', synth: 'pluck', role: 'melody' },
          { name: 'Violin', synth: 'fm', role: 'harmony' },
          { name: 'Orchestra', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'Debussy impressionism, twelve-tone, early modernism',
        bpm: 88,
      },
      contemporary: {
        instruments: [
          { name: 'Piano', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Strings', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Electronic music (Berlin school, techno), pop, film scores',
        bpm: 124,
      },
    },
  },

  {
    id: 'eastern_europe',
    name: 'Eastern Europe',
    lat: 46,
    lng: 23,
    radius: 10,
    color: 'rgba(99, 102, 241, 0.35)',
    instruments: ['Cimbalom', 'Gadulka', 'Kaval', 'Gaida', 'Tapan drum'],
    scale: 'phrygian',
    rhythm: '7/8, 9/8, 11/8 Balkan odd meters',
    rootNote: 62, // D4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Pan pipes', synth: 'sine', role: 'melody' }],
        eraNote: 'Thracian ritual music, Dacian warriors\' battle tunes',
        bpm: 84,
      },
      classical: {
        instruments: [
          { name: 'Kaval', synth: 'sine', role: 'melody' },
          { name: 'Tapan', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Byzantine sacred music, Orthodox chant traditions',
        bpm: 88,
      },
      medieval: {
        instruments: [
          { name: 'Gadulka', synth: 'fm', role: 'melody' },
          { name: 'Kaval', synth: 'sine', role: 'harmony' },
          { name: 'Tapan', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Bulgarian, Serbian, Romanian folk traditions crystallize',
        bpm: 92,
      },
      renaissance: {
        instruments: [
          { name: 'Cimbalom', synth: 'metal', role: 'melody' },
          { name: 'Gadulka', synth: 'fm', role: 'harmony' },
          { name: 'Gaida', synth: 'triangle', role: 'drone' },
          { name: 'Tapan', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Ottoman influence creates unique East-West musical fusion',
        bpm: 96,
      },
      industrial: {
        instruments: [
          { name: 'Cimbalom', synth: 'metal', role: 'melody' },
          { name: 'Gadulka', synth: 'fm', role: 'harmony' },
          { name: 'Clarinet', synth: 'sine', role: 'harmony' },
          { name: 'Tapan', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Romani music spreads; national romantic composers emerge',
        bpm: 100,
      },
      modern: {
        instruments: [
          { name: 'Cimbalom', synth: 'metal', role: 'melody' },
          { name: 'Gadulka', synth: 'fm', role: 'harmony' },
          { name: 'Accordion', synth: 'fm', role: 'harmony' },
        ],
        eraNote: 'Bartók collects folk music; communist-era folk ensembles',
        bpm: 104,
      },
      contemporary: {
        instruments: [
          { name: 'Cimbalom', synth: 'metal', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Balkan brass, turbo-folk, new folk fusion movements',
        bpm: 112,
      },
    },
  },

  {
    id: 'nordic_celtic',
    name: 'Nordic & Celtic',
    lat: 60,
    lng: -5,
    radius: 12,
    color: 'rgba(147, 197, 253, 0.35)',
    instruments: ['Fiddle', 'Nyckelharpa', 'Uilleann pipes', 'Hardanger fiddle', 'Bodhrán'],
    scale: 'dorian',
    rhythm: 'Jig 6/8, Reel 4/4, Polska 3/4',
    rootNote: 62, // D4
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Lur horn', synth: 'am', role: 'drone' }],
        eraNote: 'Bronze Age lurs, Viking skaldic traditions',
        bpm: 80,
      },
      classical: {
        instruments: [
          { name: 'Lyre', synth: 'pluck', role: 'melody' },
          { name: 'Lur', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Viking skalds, Celtic bards preserve oral tradition',
        bpm: 84,
      },
      medieval: {
        instruments: [
          { name: 'Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Pipes', synth: 'triangle', role: 'harmony' },
          { name: 'Frame drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Irish tuath music, Norse sagas set to tune',
        bpm: 92,
      },
      renaissance: {
        instruments: [
          { name: 'Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Uilleann pipes', synth: 'triangle', role: 'harmony' },
          { name: 'Bodhrán', synth: 'membrane', role: 'rhythm' },
          { name: 'Nyckelharpa', synth: 'fm', role: 'drone' },
        ],
        eraNote: 'Scots-Irish music flourishes; nyckelharpa tradition in Sweden',
        bpm: 100,
      },
      industrial: {
        instruments: [
          { name: 'Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Nyckelharpa', synth: 'fm', role: 'harmony' },
          { name: 'Hardanger fiddle', synth: 'fm', role: 'harmony' },
          { name: 'Bodhrán', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Great Famine, diaspora spreads Irish music to America',
        bpm: 108,
      },
      modern: {
        instruments: [
          { name: 'Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Uilleann pipes', synth: 'triangle', role: 'harmony' },
          { name: 'Bodhrán', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Chieftains, Planxty Celtic revival; Nordic folk revival',
        bpm: 112,
      },
      contemporary: {
        instruments: [
          { name: 'Electric Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Nyckelharpa Drone', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Celtic punk, Nordic noir folk, Heilung\'s neo-shamanic music',
        bpm: 120,
      },
    },
  },

  // ── AMERICAS ───────────────────────────────────────────────────────────────
  {
    id: 'latin_america',
    name: 'Latin America',
    lat: -10,
    lng: -65,
    radius: 20,
    color: 'rgba(239, 68, 68, 0.35)',
    instruments: ['Charango', 'Quena', 'Maracas', 'Cuatro', 'Congas'],
    scale: 'minor',
    rhythm: 'Son clave, tresillo, samba, bossa',
    rootNote: 57, // A3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Siku panpipes', synth: 'sine', role: 'melody' }],
        eraNote: 'Aztec, Maya, Inca ritual music — drums and panpipes',
        bpm: 80,
      },
      classical: {
        instruments: [
          { name: 'Quena', synth: 'sine', role: 'melody' },
          { name: 'Tinya drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Inca empire — huayno and ritual sun ceremonies',
        bpm: 84,
      },
      medieval: {
        instruments: [
          { name: 'Quena', synth: 'sine', role: 'melody' },
          { name: 'Charango', synth: 'pluck', role: 'harmony' },
          { name: 'Bombo', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Aztec florid court music; Andean regional styles emerge',
        bpm: 88,
      },
      renaissance: {
        instruments: [
          { name: 'Charango', synth: 'pluck', role: 'melody' },
          { name: 'Guitar (Spanish)', synth: 'pluck', role: 'harmony' },
          { name: 'Quena', synth: 'sine', role: 'harmony' },
          { name: 'Maracas', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Colonial syncretism — Spanish guitars meet Andean instruments',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Guitar', synth: 'pluck', role: 'melody' },
          { name: 'Charango', synth: 'pluck', role: 'harmony' },
          { name: 'Cuatro', synth: 'pluck', role: 'harmony' },
          { name: 'Congas', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Habanera, son cubano, tango roots emerge from colonial port cities',
        bpm: 96,
      },
      modern: {
        instruments: [
          { name: 'Guitar', synth: 'pluck', role: 'melody' },
          { name: 'Congas', synth: 'membrane', role: 'rhythm' },
          { name: 'Maracas', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Tango golden age, samba, bossa nova, cumbia — Latin explosion',
        bpm: 100,
      },
      contemporary: {
        instruments: [
          { name: 'Guitar', synth: 'pluck', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Reggaeton Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Bass', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Reggaeton, Latin trap, J Balvin — most-streamed music on earth',
        bpm: 94,
      },
    },
  },

  {
    id: 'north_america',
    name: 'North America',
    lat: 45,
    lng: -100,
    radius: 18,
    color: 'rgba(59, 130, 246, 0.35)',
    instruments: ['Banjo', 'Harmonica', 'Native flute', 'Fiddle', 'Resonator guitar'],
    scale: 'blues',
    rhythm: 'Shuffle, swing 4/4, 12-bar blues',
    rootNote: 55, // G3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Native flute', synth: 'sine', role: 'melody' }],
        eraNote: 'Native American ceremonial music, drum circles, chant traditions',
        bpm: 72,
      },
      classical: {
        instruments: [
          { name: 'Drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Native flute', synth: 'sine', role: 'melody' },
        ],
        eraNote: 'Plains Indian pow-wow traditions, Eastern woodland ceremonies',
        bpm: 76,
      },
      medieval: {
        instruments: [
          { name: 'Native flute', synth: 'sine', role: 'melody' },
          { name: 'Drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Rattle', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Mound-builder cultures, Plains Nations — rich oral traditions',
        bpm: 80,
      },
      renaissance: {
        instruments: [
          { name: 'Fiddle', synth: 'fm', role: 'melody' },
          { name: 'Banjo (proto)', synth: 'pluck', role: 'harmony' },
          { name: 'Hand drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Native flute', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Colonial folk music — Appalachian, African slave musical fusion begins',
        bpm: 92,
      },
      industrial: {
        instruments: [
          { name: 'Banjo', synth: 'pluck', role: 'melody' },
          { name: 'Fiddle', synth: 'fm', role: 'harmony' },
          { name: 'Harmonica', synth: 'triangle', role: 'harmony' },
          { name: 'Snare drum', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Minstrelsy, spirituals, ragtime roots — pre-blues tradition',
        bpm: 96,
      },
      modern: {
        instruments: [
          { name: 'Resonator guitar', synth: 'pluck', role: 'melody' },
          { name: 'Harmonica', synth: 'triangle', role: 'harmony' },
          { name: 'Drum kit', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Blues (Robert Johnson), jazz, country, early rock and roll',
        bpm: 104,
      },
      contemporary: {
        instruments: [
          { name: 'Electric Guitar', synth: 'fm', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Trap Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Bass', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Hip-hop, country pop, EDM — America\'s global musical dominance',
        bpm: 140,
      },
    },
  },

  {
    id: 'caribbean',
    name: 'Caribbean',
    lat: 18,
    lng: -70,
    radius: 8,
    color: 'rgba(20, 184, 166, 0.35)',
    instruments: ['Steel pan', 'Congas', 'Tres guitar', 'Bata drums', 'Maracas'],
    scale: 'major',
    rhythm: 'Clave, reggae one-drop, calypso',
    rootNote: 55, // G3
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Arawak drum', synth: 'membrane', role: 'rhythm' }],
        eraNote: 'Taíno and Carib indigenous musical traditions',
        bpm: 88,
      },
      classical: {
        instruments: [
          { name: 'Drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Shell trumpet', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Post-Columbian — African slave traditions survive in secret',
        bpm: 92,
      },
      medieval: {
        instruments: [
          { name: 'Bata drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Maracas', synth: 'noise', role: 'rhythm' },
          { name: 'Voice', synth: 'sine', role: 'melody' },
        ],
        eraNote: 'African religious music syncretizes with Catholic traditions',
        bpm: 96,
      },
      renaissance: {
        instruments: [
          { name: 'Bata drums', synth: 'membrane', role: 'rhythm' },
          { name: 'Tres guitar', synth: 'pluck', role: 'melody' },
          { name: 'Maracas', synth: 'noise', role: 'rhythm' },
          { name: 'Voice', synth: 'sine', role: 'drone' },
        ],
        eraNote: 'Son cubano roots emerge from Afro-Cuban-Spanish synthesis',
        bpm: 100,
      },
      industrial: {
        instruments: [
          { name: 'Tres guitar', synth: 'pluck', role: 'melody' },
          { name: 'Congas', synth: 'membrane', role: 'rhythm' },
          { name: 'Maracas', synth: 'noise', role: 'rhythm' },
          { name: 'Voice', synth: 'sine', role: 'harmony' },
        ],
        eraNote: 'Merengue, son, calypso emerge — Trinidad steelband invented',
        bpm: 104,
      },
      modern: {
        instruments: [
          { name: 'Steel pan', synth: 'metal', role: 'melody' },
          { name: 'Congas', synth: 'membrane', role: 'rhythm' },
          { name: 'Tres guitar', synth: 'pluck', role: 'harmony' },
        ],
        eraNote: 'Reggae, ska, calypso — Bob Marley brings Rastafarian music to world',
        bpm: 96,
      },
      contemporary: {
        instruments: [
          { name: 'Steel pan', synth: 'metal', role: 'melody' },
          { name: 'Electronic', synth: 'fm', role: 'harmony' },
          { name: 'Dancehall Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Synth Bass', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Dancehall, reggaeton, Afrobeats-Caribbean fusion',
        bpm: 100,
      },
    },
  },

  // ── OCEANIA ────────────────────────────────────────────────────────────────
  {
    id: 'oceania',
    name: 'Pacific & Australia',
    lat: -25,
    lng: 135,
    radius: 20,
    color: 'rgba(56, 189, 248, 0.35)',
    instruments: ['Didgeridoo', 'Pahu drum', 'Nose flute', 'Slit drum', 'Bullroarer'],
    scale: 'droneOpen',
    rhythm: 'Circular breathing drone, free meter',
    rootNote: 48, // C3 (deep drone)
    timePeriodData: {
      ancient: {
        instruments: [{ name: 'Didgeridoo', synth: 'am', role: 'drone' }],
        eraNote: 'Aboriginal Australia — world\'s oldest musical tradition, 65,000+ years',
        bpm: 54,
      },
      classical: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Clapsticks', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Polynesian navigation songs, Papua New Guinea slit drums',
        bpm: 58,
      },
      medieval: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Pahu drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Nose flute', synth: 'sine', role: 'melody' },
        ],
        eraNote: 'Maori whakapapa song traditions, Pacific island drumming',
        bpm: 62,
      },
      renaissance: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Pahu drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Nose flute', synth: 'sine', role: 'melody' },
          { name: 'Slit drum', synth: 'metal', role: 'rhythm' },
        ],
        eraNote: 'Pre-colonial Pacific — Hawaiian hula, Maori war haka traditions',
        bpm: 68,
      },
      industrial: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Guitar (introduced)', synth: 'pluck', role: 'melody' },
          { name: 'Pahu drum', synth: 'membrane', role: 'rhythm' },
          { name: 'Clapsticks', synth: 'noise', role: 'rhythm' },
        ],
        eraNote: 'Colonial impact — traditional music suppressed but preserved in ceremony',
        bpm: 72,
      },
      modern: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Guitar', synth: 'pluck', role: 'melody' },
          { name: 'Drums', synth: 'membrane', role: 'rhythm' },
        ],
        eraNote: 'Country music, Aboriginal land rights songs, reggae fusion in Pacific',
        bpm: 88,
      },
      contemporary: {
        instruments: [
          { name: 'Didgeridoo', synth: 'am', role: 'drone' },
          { name: 'Electronic', synth: 'fm', role: 'melody' },
          { name: 'Electronic Beat', synth: 'membrane', role: 'rhythm' },
          { name: 'Deep Synth', synth: 'am', role: 'drone' },
        ],
        eraNote: 'Didgeridoo-electronica fusion, Pacific hip-hop, Indigenous voice movement',
        bpm: 96,
      },
    },
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// LOOKUP HELPERS
// ─────────────────────────────────────────────────────────────────────────────

export function getRegionById(id: string): CulturalRegion | undefined {
  return CULTURAL_REGIONS.find((r) => r.id === id)
}

export function getTimePeriodById(id: TimePeriodId): TimePeriod | undefined {
  return TIME_PERIODS.find((p) => p.id === id)
}

/**
 * Find the closest cultural region to a given lat/lng.
 * Returns the top N regions sorted by proximity.
 */
export function getRegionsByProximity(lat: number, lng: number, topN = 3): Array<{ region: CulturalRegion; distance: number; weight: number }> {
  const scored = CULTURAL_REGIONS.map((region) => {
    const dlat = lat - region.lat
    const dlng = lng - region.lng
    // Approximate geodesic distance in degrees
    const distance = Math.sqrt(dlat * dlat + dlng * dlng)
    return { region, distance }
  })

  scored.sort((a, b) => a.distance - b.distance)
  const top = scored.slice(0, topN)

  // Convert distances to blend weights (closer = higher weight)
  const invDistances = top.map((x) => 1 / Math.max(x.distance, 0.01))
  const total = invDistances.reduce((s, v) => s + v, 0)

  return top.map((x, i) => ({
    region: x.region,
    distance: x.distance,
    weight: invDistances[i] / total,
  }))
}

export const TIME_PERIOD_ORDER: TimePeriodId[] = [
  'ancient',
  'classical',
  'medieval',
  'renaissance',
  'industrial',
  'modern',
  'contemporary',
]
