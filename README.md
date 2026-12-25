<div align="center">

# Numberglyph

### three glances · no maths · nothing leaves your browser

<img src="docs/images/intro.png" alt="Numberglyph intro: Think of a number. I’ll see it. A glowing orb beside the I have my number button" width="920" />

[![PRs welcome](https://img.shields.io/badge/PRs-welcome-D4FF3A?style=flat-square&labelColor=12151A)](#drop-yours)
[![Drop yours](https://img.shields.io/badge/Drop%20yours-contribute-9B82FF?style=flat-square&labelColor=12151A)](#drop-yours)
[![No account](https://img.shields.io/badge/no%20account%20·%20no%20server-0F9E8A?style=flat-square&labelColor=12151A)](#spin-it-up)
[![Tests](https://img.shields.io/badge/every%20number%20tested-E85D4C?style=flat-square&labelColor=12151A)](#the-maths)

**Your number can’t hide.**  
Think of a number from 1 to 100. Tap the symbol it wears, three times. Numberglyph names it.

### [Play it now](https://threeindex.github.io/numberglyph/)

A free, open-source mind-reading number game that runs in your browser. No sign-up, no tracking, no server.

[The vibe](#the-vibe) ·
[How it plays](#how-it-plays) ·
[Flow](#flow) ·
[The maths](#the-maths) ·
[Spin it up](#spin-it-up) ·
[Under the hood](#under-the-hood) ·
[FAQ](#faq) ·
[Drop yours](#drop-yours) ·
[Architecture](docs/ARCHITECTURE.md) ·
[License](#license)

</div>

## The vibe

Mind-reading tricks usually make you add, double, or subtract seven. Not this one. You never do a sum, never type your number, and never search a page of scattered digits.

The numbers 1 to 100 sit in a tidy grid, each wearing a coloured symbol. You find yours, tap what it’s wearing, and do that three times. The orb focuses, then says your number out loud.

|              |                                                           |
| ------------ | --------------------------------------------------------- |
| **Range**    | Any whole number from 1 to 100                            |
| **Taps**     | Exactly three for an honest player, every time            |
| **Privacy**  | No account, no server, no AI. It all runs in your browser |
| **The rule** | It feels like magic, but it is a code you can read        |

> [!TIP]
> New here? [Spin it up](#spin-it-up) and play a round before reading [the maths](#the-maths). The trick is better the first time.

## How it plays

<div align="center">
<img src="docs/images/glance.png" alt="A glance: the 1 to 100 grid with every number wearing a coloured symbol, and five symbol buttons on the right" width="920" />
</div>

**Glance I, II, III**: the grid is reshuffled each time. Find your number, tap the symbol it wears, or press keys 1 to 5. Got one wrong? Undo the last tap, even after the reveal.

**The orb** gets warmer with every glance, so you can feel it closing in.

**The reveal** pauses to focus, then names your number. If one of your taps slipped, it often notices and asks for one more look before it answers. Wrong number? **Did I miss?** opens a GitHub issue already filled in with the game's seed and your taps, so it can be replayed exactly.

**Sound and haptics**: every symbol plays its own note, the reveal plays a chime, and phones give a light buzz. One **Sound** switch in the header turns it all off, and it remembers your choice.

<div align="center">
<img src="docs/images/reveal.png" alt="Reveal: You are thinking of 37, in large glowing letters" width="920" />
</div>

## Flow

```mermaid
flowchart LR
  A[Think of a number] --> B[Glance I: tap its symbol]
  B --> C[Glance II]
  C --> D[Glance III]
  D -->|trio is used| E[Reveal]
  D -.->|trio is unused: a slip| F[One more look]
  F -.-> E
```

The solid path is every honest game: three taps, then the reveal. The dashed path only shows up when a mis-tap lands on a trio that no number owns, and Numberglyph asks for one or two extra looks to find the right number.

## The maths

<div align="center">
<img src="docs/images/secret.png" alt="The explainer section: No magic. Just a clever code, with three numbered steps" width="920" />
</div>

The whole trick is simple on purpose:

> **three taps → one trio of symbols → one number**

- Each number secretly owns a trio, one symbol per glance, such as (circle, diamond, square).
- Five symbols give 125 possible trios. Numberglyph keeps the 100 whose symbol values (0 to 4) don’t add up to a multiple of five.
- That choice puts every symbol on exactly 20 numbers in every glance, so each grid looks evenly mixed.
- Trios and symbols are reshuffled every game, so there is no pattern to spot between games.
- Every number, across 40 shuffled games, is read correctly in three taps. `tests/deck.test.js` checks it.

> [!IMPORTANT]
> Mis-taps aren’t free. About one in four lands on one of the 25 unused trios and gets caught. The rest point at a different number and give a wrong answer. That is why the grid stays in order: it makes slips rare.

All of it lives in one pure file: [`src/engine/deck.js`](src/engine/deck.js).

## Spin it up

Node 20+.

```bash
npm install
npm run dev
```

Opens `http://localhost:5173/`.

| Script            | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Vite dev server                            |
| `npm run build`   | Production build with an offline PWA shell |
| `npm run preview` | Serve the production build                 |
| `npm run lint`    | ESLint, zero warnings allowed              |
| `npm run format`  | Prettier, including Tailwind class order   |
| `npm test`        | Vitest                                     |

## Under the hood

React 19 · Vite 6 · Tailwind CSS v4 (utility classes only; design tokens in `src/styles/theme.css`) · vite-plugin-pwa · Vitest · ESLint 9 · Prettier.

```
src/
  engine/      deck.js: the secret symbol trios and decoding (pure)
  constants/   game rules, copy, palette, UI config
  lib/         seeded RNG, shuffle, class names
  hooks/       game reducer, persistence, keyboard
  components/  reusable UI primitives
  features/    game stage and panels, info section, footer
tests/         deck (every number, balance, mis-tap recovery) and reducer
docs/          architecture notes and README images
```

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## FAQ

**Is it really reading my mind?**  
No. It reads your three taps. The trick is that three taps are enough.

**Is there an AI in here?**  
No. No model, no download, no server. One small file of plain maths.

**Does my number go anywhere?**  
Nowhere. You never type it, and the game only remembers your taps in this browser tab.

**What if I tap the wrong symbol?**  
Undo it with the button or the ← key, even after the reveal. If you don’t notice, there is about a one in four chance Numberglyph catches it and asks for another look. Otherwise it will guess wrong: tap **Did I miss?** to report it in one click.

**Why not a bigger range?**  
Five symbols over three glances give 125 trios, and 100 of them keep the grid balanced. Bigger ranges need more symbols or more glances. That’s an open [lane](#drop-yours).

**Can I play with a keyboard?**  
Yes. Enter starts, keys 1 to 5 pick a symbol, and ← undoes. Holding a key down counts as one press, focus follows you from glance to glance, and screen readers announce each glance and the reveal.

**How do I contribute?**  
[Drop yours](#drop-yours).

## Drop yours

A magic trick gets better when more people try to break it. Sharper grids, bigger ranges, catching every mis-tap: all still open, and better done as a crew.

**If you like puzzles, tiny algorithms, or polished UI, drop yours.** You don’t need to be a mathematician. Bring a PR, an issue, or a clear “it guessed wrong for me” note.

| Drop this                                   | Land it here                                  |
| ------------------------------------------- | --------------------------------------------- |
| A smarter code that catches more mis-taps   | `src/engine/deck.js` and `tests/deck.test.js` |
| Bigger ranges or more symbols               | `src/constants/game.js` and the engine        |
| Sound, haptics, accessibility, translations | `src/features/` and `src/constants/copy.js`   |
| UI, tests, or docs improvements             | Open a focused pull request                   |
| A game where it guessed wrong               | Tap **Did I miss?** on the reveal             |

`npm run format`, `npm run lint` and `npm test` must pass, and the engine stays pure.

Star it, read a mind, ship a fix. That’s the move.

## License

[MIT](LICENSE) © 2026 ThreeIndex Solutions. Fonts (Outfit and Syne) are bundled under the SIL Open Font License.
