# Architecture

Numberglyph is a single-page React app over one pure engine file. There is no backend and
nothing is fetched at runtime.

## Layers

Imports only point downwards:

```
features/   panels and the stage (GameWindow)
hooks/      useGame, gameReducer, keyboard, persistence
engine/     deck.js
constants/  rules, copy, palette, UI config
lib/        seeded RNG, shuffle, class names
```

## Engine (`engine/deck.js`)

Everything is a pure function of `(seed, answers)`, where `answers` holds the symbol
(0–4) tapped in each glance.

1. **Trios.** All triples `(a, b, c)` of symbols 0–4 with `(a + b + c) % 5 !== 0`: exactly
   100 of the 125. Fixing any one position leaves 20 triples for each symbol, so every
   glance shows each symbol on exactly 20 numbers.
2. **Per game.** The seed shuffles the triples onto the numbers 1–100, and each glance
   relabels the five symbols with its own derived seed. Relabelling keeps the balance
   and the 25 unused triples, so the guarantees hold in every game.
3. **Decoding.** After three taps, the numbers whose trio is closest to the taps are the
   candidates. Honest taps match exactly one trio.
4. **Sensed slips.** One wrong tap lands on an unused trio in one case out of four (for
   any glance, exactly one of the four wrong symbols completes a multiple of five). Then
   all twelve trios one tap away are candidates. Extra glances light only those numbers,
   handing out the five symbols in turn (12 → at most 3 → 1, so two looks at most); only
   symbols in use can be tapped. Any other mis-tap lands on a real trio and gives a
   wrong number; the sorted grid keeps those rare.
5. **Confidence** for the orb is how far the numbers consistent with the taps so far
   have shrunk, on a log scale.

`nextStep(seed, answers)` returns either the next card
(`{ round, isExtra, symbolOf, symbols }`) or the reveal `{ number, sensedSlip }`. Because
it is recomputed from the seed and the answers, undo is "drop the last tap" and a refresh
resumes the exact same grid.

## State and persistence

`gameReducer` stores only `phase` (INTRO, PLAYING), `seed`, `answers` and the slide
`direction`, in sessionStorage via `usePersistedReducer`. Answers must be symbol indexes;
restored state is validated and replaced by a new game if malformed.

## UI

`SymbolPanel` shows a sorted 10 × 10 grid; each number is tinted in its symbol's colour
and carries the matching shape (`ShapeMark`), so colour-blind players can play. Five
buttons use the same colour and shape pairs from `constants/palette.js`. In extra glances
the non-candidates are dimmed and unused symbols are disabled.

## Accessibility

- Keys 1–5 pick a symbol, ← undoes (on the reveal too, which also has an undo button),
  Enter starts and plays again.
- Every grid cell has an accessible name such as "37, teal circle"; buttons are named
  by colour and shape.
- Each glance replaces the panel; if that removed the focused button, `useRestoreFocus`
  moves focus to the new panel's main control (first symbol, start, play again), so
  keyboard and screen-reader players never land back on the page body.
- The orb is a `role="meter"`. One `aria-live` region at stage level (`announcement.js`)
  announces each glance, the suspense and the number; panels remount per glance, and a
  live region mounted with its text is often not read out.
- Held keys auto-repeat; repeats are ignored, so holding 1 or ← acts once.

## Feedback and reports

- `useFeedback` plays synthesised tones (`lib/audio.js`, Web Audio, no files) and short
  vibrations for taps, undo and the reveal. One switch (`role="switch"`) turns both off;
  the choice is kept in localStorage. Every cue is best effort and silent when blocked.
- `wrongGuessReport.js` builds the "Did I miss?" link: a GitHub new-issue URL filled in
  with the seed and taps, mirroring the bug report template. Nothing is sent until the
  player submits on GitHub.
- Every animation is `motion-safe`; with reduced motion the reveal suspense is skipped
  and confetti is hidden.

## Testing

- `tests/deck.test.js`:
  - every number gets a distinct trio, and each symbol appears exactly 20 times per glance;
  - for 40 seeds, every number is read honestly in exactly three taps;
  - for 10 seeds, every number and every possible single mis-tap, a sensed slip still
    ends on the right number within two extra looks;
  - grids reshuffle per seed, results are deterministic, and any taps end in range.
- `tests/gameReducer.test.js`: the state machine.
- `tests/undoOnReveal.test.js`: undo from a reveal returns to the exact final glance.
- `tests/wrongGuessReport.test.js`: the report URL, and that its seed and taps replay the game.
- `tests/announcement.test.js`, `tests/useRestoreFocus.test.js`, `tests/useStepKeyboard.test.js`,
  `tests/audio.test.js`: live-region text, focus, key repeat, and the tone scheduler.
