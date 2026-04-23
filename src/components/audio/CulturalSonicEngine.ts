// ─────────────────────────────────────────────────────────────────────────────
// TERRASONICS v2 — CulturalSonicEngine
// Synthesizes culturally-authentic music from lat/lng + time period.
// Uses Tone.js for all synthesis.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  CulturalRegion,
  TimePeriodId,
  InstrumentDef,
  ScaleType,
} from '@/lib/culturalData'
import {
  CULTURAL_REGIONS,
  SCALES,
  TIME_PERIODS,
  getRegionsByProximity,
} from '@/lib/culturalData'

// Lazy Tone.js import — avoid SSR issues
type ToneModule = typeof import('tone')
let Tone: ToneModule | null = null

async function getTone(): Promise<ToneModule> {
  if (!Tone) {
    Tone = await import('tone')
  }
  return Tone
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface ActiveVoice {
  synth: import('tone').Synth | import('tone').PluckSynth | import('tone').FMSynth |
         import('tone').AMSynth | import('tone').MembraneSynth | import('tone').MetalSynth |
         import('tone').NoiseSynth
  part: import('tone').Part | import('tone').Sequence | import('tone').Loop | null
  regionId: string
  instrumentDef: InstrumentDef
  gainNode: import('tone').Gain
}

export interface EngineState {
  isPlaying: boolean
  isReady: boolean
  activeRegions: Array<{ region: CulturalRegion; weight: number }>
  currentTimePeriod: TimePeriodId
  volume: number
  lat: number
  lng: number
}

// ─── Scale utilities ──────────────────────────────────────────────────────────

/**
 * Convert a scale (semitone offsets) + root MIDI note → array of frequency strings
 * e.g. ["C4", "D4", "E4", ...]
 */
function scaleToFrequencies(
  scaleType: ScaleType,
  rootMidi: number,
  octaves = 2
): Array<{ note: string; detune: number }> {
  const intervals = SCALES[scaleType]
  const results: Array<{ note: string; detune: number }> = []

  for (let oct = 0; oct < octaves; oct++) {
    for (const interval of intervals) {
      const whole = Math.floor(interval)
      const frac = interval - whole
      const midi = rootMidi + oct * 12 + whole
      // Convert MIDI to note name
      const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
      const octave = Math.floor(midi / 12) - 1
      const note = noteNames[midi % 12]
      results.push({
        note: `${note}${octave}`,
        detune: frac * 100, // fractional semitone → cents
      })
    }
  }

  return results
}

/**
 * Generate a melodic pattern from scale notes based on rhythm style.
 * Returns an array of {time, note, duration, detune}.
 */
function generateMelodicPattern(
  notes: Array<{ note: string; detune: number }>,
  rhythmStyle: string,
  bpm: number,
  role: InstrumentDef['role']
): Array<{ time: string; note: string; duration: string; velocity: number; detune: number }> {
  const patterns: typeof result = []
  const result: Array<{ time: string; note: string; duration: string; velocity: number; detune: number }> = []

  if (role === 'drone') {
    // Sustained root note
    result.push({ time: '0:0:0', note: notes[0].note, duration: '1m', velocity: 0.4, detune: notes[0].detune })
    return result
  }

  if (role === 'rhythm') {
    // Short rhythmic hits
    const beats = rhythmStyle.includes('7/8') ? 7 : rhythmStyle.includes('6/8') ? 6 : 4
    for (let i = 0; i < beats; i++) {
      result.push({
        time: `0:${i}:0`,
        note: notes[0].note,
        duration: '8n',
        velocity: i === 0 ? 0.8 : 0.5,
        detune: 0,
      })
    }
    return result
  }

  if (role === 'harmony') {
    // Slower chord-like hits
    result.push({ time: '0:0:0', note: notes[Math.min(2, notes.length - 1)].note, duration: '2n', velocity: 0.45, detune: notes[2]?.detune ?? 0 })
    result.push({ time: '0:2:0', note: notes[Math.min(4, notes.length - 1)].note, duration: '2n', velocity: 0.4, detune: notes[4]?.detune ?? 0 })
    return result
  }

  // Melody — create a flowing melodic line
  const melodySteps = Math.min(notes.length, 8)
  const notePool = notes.slice(0, melodySteps)

  // Different patterns for different rhythms
  const isComplex = rhythmStyle.includes('7/8') || rhythmStyle.includes('11/8')
  const isTriple = rhythmStyle.includes('3/4') || rhythmStyle.includes('6/8') || rhythmStyle.includes('Jig')

  if (isComplex) {
    // Odd meter — accent groupings 3+2+2 for 7/8
    const accents = [0, 3, 5]
    for (let i = 0; i < 7; i++) {
      const idx = i % notePool.length
      const vel = accents.includes(i) ? 0.75 : 0.5
      result.push({
        time: `0:0:${i * 2}`, // 16th note spacing
        note: notePool[idx].note,
        duration: '8n',
        velocity: vel,
        detune: notePool[idx].detune,
      })
    }
  } else if (isTriple) {
    // Triple feel — waltz or jig
    for (let i = 0; i < 6; i++) {
      const idx = i % notePool.length
      result.push({
        time: `0:0:${i * 2}`,
        note: notePool[idx].note,
        duration: i % 3 === 0 ? '4n' : '8n',
        velocity: i % 3 === 0 ? 0.8 : 0.55,
        detune: notePool[idx].detune,
      })
    }
  } else {
    // Standard 4/4 — moderate melodic flow
    const intervals = [0, 2, 4, 0, 3, 5, 2, 7]
    for (let i = 0; i < 8; i++) {
      const idx = intervals[i] % notePool.length
      result.push({
        time: `0:0:${i * 2}`,
        note: notePool[idx].note,
        duration: '8n',
        velocity: i % 4 === 0 ? 0.75 : 0.55,
        detune: notePool[idx].detune,
      })
    }
  }

  void patterns // satisfy lint

  return result
}

// ─── Synth factory ───────────────────────────────────────────────────────────

type AnySynth = ActiveVoice['synth']

async function createSynth(tone: ToneModule, type: InstrumentDef['synth']): Promise<AnySynth> {
  switch (type) {
    case 'pluck':
      return new tone.PluckSynth({
        attackNoise: 1.5,
        dampening: 3500,
        resonance: 0.88,
      })

    case 'fm':
      return new tone.FMSynth({
        harmonicity: 3,
        modulationIndex: 8,
        oscillator: { type: 'sine' },
        modulation: { type: 'square' },
        envelope: { attack: 0.05, decay: 0.3, sustain: 0.5, release: 1.2 },
      })

    case 'am':
      return new tone.AMSynth({
        harmonicity: 0.5,
        oscillator: { type: 'sine' },
        envelope: { attack: 0.5, decay: 0.3, sustain: 0.9, release: 3 },
      })

    case 'membrane':
      return new tone.MembraneSynth({
        pitchDecay: 0.05,
        octaves: 6,
        envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.3 },
      })

    case 'metal':
      return new tone.MetalSynth({
        harmonicity: 5.1,
        modulationIndex: 32,
        resonance: 4000,
        octaves: 1.5,
        envelope: { attack: 0.001, decay: 1.2, release: 0.4 },
      })

    case 'noise':
      return new tone.NoiseSynth({
        noise: { type: 'pink' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 },
      })

    case 'triangle':
      return new tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.1, decay: 0.3, sustain: 0.7, release: 1.5 },
      })

    case 'sine':
    default:
      return new tone.Synth({
        oscillator: { type: 'sine' },
        envelope: { attack: 0.2, decay: 0.4, sustain: 0.6, release: 2 },
      })
  }
}

// ─── CulturalSonicEngine ─────────────────────────────────────────────────────

export class CulturalSonicEngine {
  private voices: Map<string, ActiveVoice> = new Map()
  private masterGain: import('tone').Gain | null = null
  private reverb: import('tone').Reverb | null = null
  private delay: import('tone').PingPongDelay | null = null
  private limiter: import('tone').Limiter | null = null
  private isReady = false
  private isPlaying = false
  private currentTimePeriod: TimePeriodId = 'contemporary'
  private currentLat = 0
  private currentLng = 0
  private volume = 0.75
  private updateTimer: ReturnType<typeof setTimeout> | null = null
  private tone: ToneModule | null = null

  private onStateChange?: (state: EngineState) => void

  constructor(onStateChange?: (state: EngineState) => void) {
    this.onStateChange = onStateChange
  }

  async init(): Promise<void> {
    if (this.isReady) return

    this.tone = await getTone()
    const tone = this.tone

    // Master chain: voices → gain → reverb → delay → limiter → destination
    this.limiter = new tone.Limiter(-3).toDestination()
    this.reverb = new tone.Reverb({ decay: 2.5, wet: 0.3 }).connect(this.limiter)
    this.delay = new tone.PingPongDelay({ delayTime: '8n', feedback: 0.2, wet: 0.15 }).connect(
      this.reverb
    )
    this.masterGain = new tone.Gain(this.volume).connect(this.delay)

    await this.reverb.generate()

    this.isReady = true
    this.emitState()
  }

  async start(): Promise<void> {
    if (!this.tone) await this.init()
    const tone = this.tone!

    await tone.start()
    this.isPlaying = true
    tone.Transport.start()

    await this.updateSoundscape(this.currentLat, this.currentLng)
    this.emitState()
  }

  stop(): void {
    if (!this.tone || !this.isPlaying) return

    this.tone.Transport.stop()
    this.clearAllVoices()
    this.isPlaying = false
    this.emitState()
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol))
    if (this.masterGain) {
      this.masterGain.gain.rampTo(this.volume, 0.1)
    }
    this.emitState()
  }

  async setTimePeriod(periodId: TimePeriodId): Promise<void> {
    if (this.currentTimePeriod === periodId) return
    this.currentTimePeriod = periodId

    const period = TIME_PERIODS.find((p) => p.id === periodId)
    if (period && this.tone) {
      // Update tempo
      this.tone.Transport.bpm.rampTo(120 * period.tempoMultiplier, 1.5)

      // Update reverb for the era
      if (this.reverb) {
        this.reverb.decay = period.reverbDecay
        this.reverb.wet.rampTo(period.reverbDecay > 3 ? 0.5 : 0.25, 1.5)
      }
    }

    if (this.isPlaying) {
      await this.updateSoundscape(this.currentLat, this.currentLng)
    }

    this.emitState()
  }

  async updatePosition(lat: number, lng: number): Promise<void> {
    this.currentLat = lat
    this.currentLng = lng

    if (!this.isPlaying) return

    // Debounce updates — don't thrash on every globe pixel
    if (this.updateTimer) clearTimeout(this.updateTimer)
    this.updateTimer = setTimeout(async () => {
      await this.updateSoundscape(lat, lng)
    }, 400)
  }

  private async updateSoundscape(lat: number, lng: number): Promise<void> {
    if (!this.tone || !this.masterGain) return

    const tone = this.tone
    const nearbyRegions = getRegionsByProximity(lat, lng, 3)

    // Determine which voices to keep, add, or fade out
    const desiredKeys = new Set<string>()
    const period = TIME_PERIODS.find((p) => p.id === this.currentTimePeriod)!

    for (const { region, weight } of nearbyRegions) {
      if (weight < 0.05) continue // Too far, skip

      const periodData = region.timePeriodData[this.currentTimePeriod]
      const activeInstruments = periodData.instruments.slice(0, period.layerCount)

      for (const instrDef of activeInstruments) {
        const key = `${region.id}:${instrDef.name}`
        desiredKeys.add(key)

        if (!this.voices.has(key)) {
          await this.spawnVoice(tone, key, region, instrDef, weight)
        } else {
          // Update gain for blend weight
          const voice = this.voices.get(key)!
          voice.gainNode.gain.rampTo(weight * 0.6, 0.8)
        }
      }
    }

    // Remove voices no longer needed
    for (const [key, voice] of this.voices) {
      if (!desiredKeys.has(key)) {
        await this.fadeOutVoice(key, voice)
      }
    }

    // Update transport BPM from primary region
    if (nearbyRegions.length > 0) {
      const primary = nearbyRegions[0].region
      const primaryPeriodData = primary.timePeriodData[this.currentTimePeriod]
      const targetBPM = primaryPeriodData.bpm * period.tempoMultiplier
      tone.Transport.bpm.rampTo(targetBPM, 2)
    }

    this.emitState()
  }

  private async spawnVoice(
    tone: ToneModule,
    key: string,
    region: CulturalRegion,
    instrDef: InstrumentDef,
    weight: number
  ): Promise<void> {
    if (!this.masterGain) return

    const synth = await createSynth(tone, instrDef.synth)
    const gainNode = new tone.Gain(weight * 0.6).connect(this.masterGain)

    // Connect synth to gain
    synth.connect(gainNode)

    const notes = scaleToFrequencies(region.scale, region.rootNote, 2)
    const periodData = region.timePeriodData[this.currentTimePeriod]
    const pattern = generateMelodicPattern(notes, region.rhythm, periodData.bpm, instrDef.role)

    let part: import('tone').Part | import('tone').Loop | null = null

    if (instrDef.role === 'drone') {
      // Drone — just play the root continuously
      const droneNote = notes[0]
      const loop = new tone.Loop((time) => {
        try {
          if (instrDef.synth === 'pluck') {
            ;(synth as import('tone').PluckSynth).triggerAttack(droneNote.note, time)
          } else if (instrDef.synth === 'noise') {
            ;(synth as import('tone').NoiseSynth).triggerAttackRelease('1m', time)
          } else if (instrDef.synth === 'membrane' || instrDef.synth === 'metal') {
            ;(synth as import('tone').MembraneSynth).triggerAttackRelease(
              droneNote.note,
              '1m',
              time
            )
          } else {
            const s = synth as import('tone').Synth | import('tone').FMSynth | import('tone').AMSynth
            if (droneNote.detune !== 0) s.detune.value = droneNote.detune
            s.triggerAttackRelease(droneNote.note, '2m', time)
          }
        } catch {
          // Synth may have been disposed
        }
      }, '2m')
      loop.start(0)
      part = loop
    } else if (instrDef.role === 'rhythm') {
      // Rhythmic pattern
      const rhythmPart = new tone.Part((time, value) => {
        try {
          if (instrDef.synth === 'membrane') {
            ;(synth as import('tone').MembraneSynth).triggerAttackRelease(
              value.note,
              value.duration,
              time,
              value.velocity
            )
          } else if (instrDef.synth === 'noise') {
            ;(synth as import('tone').NoiseSynth).triggerAttackRelease(
              value.duration,
              time,
              value.velocity
            )
          } else if (instrDef.synth === 'metal') {
            ;(synth as import('tone').MetalSynth).triggerAttackRelease(
              value.duration,
              time,
              value.velocity
            )
          } else {
            const s = synth as import('tone').Synth
            s.triggerAttackRelease(value.note, value.duration, time, value.velocity)
          }
        } catch {
          // disposed
        }
      }, pattern)
      rhythmPart.loop = true
      rhythmPart.loopEnd = '1m'
      rhythmPart.start(0)
      part = rhythmPart
    } else {
      // Melody / harmony pattern
      const melodyPart = new tone.Part((time, value) => {
        try {
          if (instrDef.synth === 'pluck') {
            ;(synth as import('tone').PluckSynth).triggerAttack(value.note, time)
          } else if (instrDef.synth === 'metal') {
            ;(synth as import('tone').MetalSynth).triggerAttackRelease(
              value.duration,
              time,
              value.velocity
            )
          } else if (instrDef.synth === 'noise') {
            ;(synth as import('tone').NoiseSynth).triggerAttackRelease(
              value.duration,
              time,
              value.velocity
            )
          } else {
            const s = synth as import('tone').Synth | import('tone').FMSynth | import('tone').AMSynth
            if (value.detune !== 0) s.detune.value = value.detune
            s.triggerAttackRelease(value.note, value.duration, time, value.velocity)
          }
        } catch {
          // disposed
        }
      }, pattern)
      melodyPart.loop = true
      melodyPart.loopEnd = '2m'
      melodyPart.start(0)
      part = melodyPart
    }

    this.voices.set(key, {
      synth,
      part,
      regionId: region.id,
      instrumentDef: instrDef,
      gainNode,
    })
  }

  private async fadeOutVoice(key: string, voice: ActiveVoice): Promise<void> {
    if (!this.tone) return

    // Fade out gain over 1 second then dispose
    voice.gainNode.gain.rampTo(0, 1)

    setTimeout(() => {
      try {
        voice.part?.stop()
        voice.part?.dispose()
        voice.synth.disconnect()
        voice.synth.dispose()
        voice.gainNode.dispose()
      } catch {
        // Already disposed
      }
      this.voices.delete(key)
    }, 1200)
  }

  private clearAllVoices(): void {
    for (const [key, voice] of this.voices) {
      try {
        voice.part?.stop()
        voice.part?.dispose()
        voice.synth.disconnect()
        voice.synth.dispose()
        voice.gainNode.dispose()
      } catch {
        // Already disposed
      }
      this.voices.delete(key)
    }
  }

  getActiveRegions(): Array<{ region: CulturalRegion; weight: number }> {
    return getRegionsByProximity(this.currentLat, this.currentLng, 3).map((x) => ({
      region: x.region,
      weight: x.weight,
    }))
  }

  getState(): EngineState {
    return {
      isPlaying: this.isPlaying,
      isReady: this.isReady,
      activeRegions: this.getActiveRegions(),
      currentTimePeriod: this.currentTimePeriod,
      volume: this.volume,
      lat: this.currentLat,
      lng: this.currentLng,
    }
  }

  private emitState(): void {
    this.onStateChange?.(this.getState())
  }

  dispose(): void {
    this.stop()
    this.clearAllVoices()
    this.masterGain?.dispose()
    this.reverb?.dispose()
    this.delay?.dispose()
    this.limiter?.dispose()
    this.isReady = false
    this.tone = null
  }
}

// Singleton instance for use across the app
let engineInstance: CulturalSonicEngine | null = null

export function getEngine(onStateChange?: (state: EngineState) => void): CulturalSonicEngine {
  if (!engineInstance) {
    engineInstance = new CulturalSonicEngine(onStateChange)
  }
  return engineInstance
}

export function destroyEngine(): void {
  engineInstance?.dispose()
  engineInstance = null
}
