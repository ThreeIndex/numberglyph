/**
 * UI-only settings that are not game rules: anchors, link targets and effect sizes.
 * Layer: constants.
 */

/** Anchor id of the contribution section, used by the scroll cue. */
export const INFO_SECTION_ID = 'contribute'

export const LINKS = Object.freeze({
  REPOSITORY: 'https://github.com/threeindex/numberglyph',
  ISSUES: 'https://github.com/threeindex/numberglyph/issues',
})

export const CONFETTI = Object.freeze({
  PIECE_COUNT: 48,
  /** Pieces start falling within this window so the burst feels organic, not in lockstep. */
  MAX_DELAY_MS: 600,
  MIN_DURATION_MS: 1800,
  MAX_DURATION_MS: 3000,
})

/** Media query for the OS-level "reduce motion" accessibility setting. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/** C major pentatonic: any run of taps sounds in key, so a game never sounds wrong. */
const NOTE_HZ = Object.freeze({
  E4: 329.63,
  A4: 440,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  G5: 783.99,
  A5: 880,
  C6: 1046.5,
})

const tone = (frequency, durationS, offsetS = 0, gain = 0.08) =>
  Object.freeze({ frequency, durationS, offsetS, gain, type: 'triangle' })

/** Sound and vibration cues. Vibration patterns are in milliseconds. */
export const FEEDBACK = Object.freeze({
  STORAGE_KEY: 'numberglyph/sound@1',
  ON: 'on',
  OFF: 'off',
  CUES: Object.freeze({
    /** One note per symbol, in palette order. */
    TAP: Object.freeze(
      [NOTE_HZ.C5, NOTE_HZ.D5, NOTE_HZ.E5, NOTE_HZ.G5, NOTE_HZ.A5].map((frequency) =>
        Object.freeze({ tones: Object.freeze([tone(frequency, 0.18)]), vibrate: 12 }),
      ),
    ),
    UNDO: Object.freeze({
      tones: Object.freeze([tone(NOTE_HZ.A4, 0.12), tone(NOTE_HZ.E4, 0.18, 0.08)]),
      vibrate: Object.freeze([8, 40, 8]),
    }),
    REVEAL: Object.freeze({
      tones: Object.freeze([
        tone(NOTE_HZ.C5, 0.5, 0),
        tone(NOTE_HZ.E5, 0.5, 0.09),
        tone(NOTE_HZ.G5, 0.6, 0.18),
        tone(NOTE_HZ.C6, 0.9, 0.27, 0.1),
      ]),
      vibrate: Object.freeze([30, 60, 30, 60, 90]),
    }),
    ON: Object.freeze({ tones: Object.freeze([tone(NOTE_HZ.G5, 0.15)]), vibrate: 10 }),
  }),
})
