/**
 * UI-only settings that are not game rules: anchors, link targets and effect sizes.
 * Layer: constants.
 */

/** Anchor id of the contribution section, used by the scroll cue. */
export const INFO_SECTION_ID = 'contribute'

export const LINKS = Object.freeze({
  REPOSITORY: 'https://github.com/ThreeIndex-Solutions/numberglyph',
  ISSUES: 'https://github.com/ThreeIndex-Solutions/numberglyph/issues',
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
