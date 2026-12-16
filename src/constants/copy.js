/**
 * Every user-facing string. Components read text from here so wording can change
 * (or be translated) without touching markup.
 *
 * Editorial rule: in the game, Numberglyph speaks like a mind reader ("I see it"), never
 * mentions sums, bits or patterns. The info section below the stage reveals the method.
 * Layer: constants.
 */
import { RANGE, ROUNDS } from './game.js'

export const BRAND = Object.freeze({
  PREFIX: 'Number',
  ACCENT: 'glyph',
  TAGLINE: 'Your number can’t hide',
})

export const INTRO_COPY = Object.freeze({
  EYEBROW: 'One number · Four glances',
  TITLE: 'Think of a number. I’ll see it.',
  BODY: `Any whole number from ${RANGE.MIN} to ${RANGE.MAX}. Four glances, no maths.`,
  CTA: 'I have my number',
  HINT: 'Press Enter to begin',
})

const ROMAN = Object.freeze(['I', 'II', 'III', 'IV'])

export const SYMBOL_COPY = Object.freeze({
  eyebrow: (round) => `Glance ${ROMAN[round] ?? round + 1} of ${ROMAN[ROUNDS - 1]}`,
  EXTRA_EYEBROW: 'One more look',
  QUESTION: 'What is your number wearing?',
  EXTRA_QUESTION: 'Something flickered. Is your number lit? What is it wearing now?',
  GRID_LABEL: 'The numbers 1 to 100',
  CHOICES_LABEL: 'The symbol your number wears',
  symbolName: (color) => `${color.label} ${color.shape.toLowerCase()}`,
  cellLabel: (number, color) =>
    `${number}, ${color.label.toLowerCase()} ${color.shape.toLowerCase()}`,
  UNDO: 'Undo last tap',
  RESTART: 'Start over',
  KEYBOARD_HINT: 'Keys 1–5 pick a symbol · ← undo',
})

/** What the orb murmurs as it grows surer, lowest confidence first. */
export const ORB_MOODS = Object.freeze([
  { from: 0, text: 'Reading the sky…' },
  { from: 0.25, text: 'Your number is getting warmer…' },
  { from: 0.55, text: 'The stars are aligning…' },
  { from: 0.85, text: 'I can almost see it…' },
])

export const ORB_COPY = Object.freeze({
  ariaLabel: (percent) => `Numberglyph is ${percent}% sure`,
})

export const REVEAL_COPY = Object.freeze({
  FOCUSING: 'Focusing…',
  EYEBROW: 'You are thinking of',
  HONEST: 'Read from the stars alone.',
  SLIP: 'Your eyes slipped once. I saw straight through it.',
  PLAY_AGAIN: 'Read my mind again',
  KEYBOARD_HINT: 'Press Enter to play again',
})

export const SCROLL_CUE = 'How does it work?'

export const INFO_COPY = Object.freeze({
  EYEBROW: 'Open source · The secret, revealed',
  TITLE: 'No magic. Just a clever code.',
  BODY: 'Numberglyph never sees your number. It reads your taps instead.',
  METHOD_LABEL: 'How the trick works',
  METHOD: Object.freeze([
    Object.freeze({
      title: 'A secret code',
      body: 'Every number wears one symbol per glance, giving it a four-symbol code. The codes are reshuffled every game.',
    }),
    Object.freeze({
      title: 'Perfectly mixed',
      body: 'The codes are chosen so each symbol sits on exactly 20 numbers per glance.',
    }),
    Object.freeze({
      title: 'Four taps, one number',
      body: 'Your taps point at one code. One wrong tap creates an unused code, so extra looks can identify your number.',
    }),
  ]),
  LANES_EYEBROW: 'Open a PR',
  LANES: Object.freeze([
    'Prettier grids',
    'Bigger ranges',
    'Catching every mis-tap',
    'Sound and haptics',
    'Accessibility',
    'Translations',
  ]),
  CONTRIBUTE_EYEBROW: 'Your move',
  CONTRIBUTE_TITLE: 'Can you make the trick even harder to see through?',
  CONTRIBUTE_BODY: 'The whole secret lives in one small file. Read it, break it, improve it.',
  CONTRIBUTE_FILE: 'src/engine/deck.js',
  ISSUES: 'Suggest an idea',
  REPOSITORY: 'Read the source',
})

export const FOOTER_COPY = Object.freeze({
  LEFT: 'Made of stars and symbols',
  RIGHT: 'No account · Nothing leaves your browser',
})
