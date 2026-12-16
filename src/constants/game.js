/**
 * Game rules. Every number the engine, reducer or UI depends on lives here so the mind
 * reader can be tuned in one place.
 * Layer: constants (imports nothing).
 */

/** The player thinks of a whole number in this range. */
export const RANGE = Object.freeze({ MIN: 1, MAX: 100 })

/** Glances in every game; each one the player taps the symbol their number is wearing. */
export const ROUNDS = 4

/** Symbols a number can wear in a round. SYMBOL_COUNT ** ROUNDS must cover the range. */
export const SYMBOL_COUNT = 5

/** Extra looks allowed after a sensed mis-tap. */
export const MAX_EXTRA_ROUNDS = 3

/** The numbers are laid out in order, this many per row. */
export const GRID_COLUMNS = 10

export const PHASE = Object.freeze({
  INTRO: 'INTRO',
  PLAYING: 'PLAYING',
})

/** What the engine wants next. */
export const STEP = Object.freeze({
  CARD: 'card',
  REVEAL: 'reveal',
})

export const DIRECTION = Object.freeze({
  FORWARD: 'FORWARD',
  BACKWARD: 'BACKWARD',
})

export const TIMING_MS = Object.freeze({
  /** The orb "focuses" this long before the number appears. */
  REVEAL_SUSPENSE: 1800,
})

/** Bump the key when persisted games are incompatible with the current rules. */
export const STORAGE_KEY = 'starseer/number@3'
