/**
 * Builds the "Did I miss?" link: a GitHub issue pre-filled with everything needed to
 * replay the game. The engine is a pure function of (seed, taps), so a report holding
 * both reproduces the exact grids the player saw. Nothing is sent anywhere: the link
 * only opens GitHub, where the player chooses whether to submit.
 * Layer: features/game (pure, no React).
 */
import { REPORT_COPY, SYMBOL_COPY } from '@/constants/copy.js'
import { ROUNDS } from '@/constants/game.js'
import { PALETTE } from '@/constants/palette.js'
import { LINKS } from '@/constants/ui.js'

/**
 * @param {number} index 0-based tap.
 * @param {number} symbol
 * @returns {string} e.g. "1. Glance I of III: Teal circle"
 */
function tapLine(index, symbol) {
  const glance = index < ROUNDS ? SYMBOL_COPY.eyebrow(index) : SYMBOL_COPY.EXTRA_EYEBROW
  return `${index + 1}. ${glance}: ${SYMBOL_COPY.symbolName(PALETTE[symbol])}`
}

/**
 * Mirrors .github/ISSUE_TEMPLATE/bug_report.md, with the facts already filled in.
 *
 * @param {{ seed: number, answers: ReadonlyArray<number>, number: number }} game
 * @returns {string}
 */
export function wrongGuessReportBody({ seed, answers, number }) {
  const taps = `[${answers.join(', ')}]`
  return [
    '**What happened**',
    REPORT_COPY.said(number),
    '',
    '**The number you were thinking of**',
    REPORT_COPY.NUMBER_PROMPT,
    '',
    '**The symbol you tapped in each glance**',
    ...answers.map((symbol, index) => tapLine(index, symbol)),
    '',
    '**Browser and device**',
    REPORT_COPY.DEVICE_PROMPT,
    '',
    '**Replay**',
    `Seed \`${seed}\`, taps \`${taps}\`: \`nextStep(${seed}, ${taps})\` rebuilds this game.`,
  ].join('\n')
}

/**
 * @param {{ seed: number, answers: ReadonlyArray<number>, number: number }} game
 * @returns {string} A github.com "new issue" URL.
 */
export function wrongGuessReportUrl(game) {
  const params = new URLSearchParams({
    title: REPORT_COPY.title(game.number),
    labels: 'bug',
    body: wrongGuessReportBody(game),
  })
  return `${LINKS.ISSUES}/new?${params}`
}
