/**
 * What the stage's live region says for the current panel. Panels remount on every
 * glance, and a live region that is mounted together with its text is often not read
 * out, so a single region that outlives the panels speaks for all of them.
 * Layer: features/game (pure, no React).
 */
import { REVEAL_COPY, SYMBOL_COPY } from '@/constants/copy.js'
import { ROUNDS, STEP } from '@/constants/game.js'

/**
 * @param {Object} view
 * @param {string} view.panel A PHASE or STEP value.
 * @param {import('@/engine/deck.js').Step | null} view.step
 * @param {boolean} view.isNumberShown The reveal has finished its suspense.
 * @returns {string} Empty when there is nothing to announce (the intro).
 */
export function announcementFor({ panel, step, isNumberShown }) {
  if (panel === STEP.CARD) {
    const { card } = step
    return card.isExtra
      ? SYMBOL_COPY.extraAnnouncement(card.round - ROUNDS + 1)
      : `${SYMBOL_COPY.eyebrow(card.round)}. ${SYMBOL_COPY.QUESTION}`
  }
  if (panel === STEP.REVEAL) {
    if (!isNumberShown) return REVEAL_COPY.FOCUSING
    const verdict = step.sensedSlip ? REVEAL_COPY.SLIP : REVEAL_COPY.HONEST
    return `${REVEAL_COPY.EYEBROW} ${step.number}. ${verdict}`
  }
  return ''
}
