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

**Glance I, II, III**: the grid is reshuffled each time. Find your number, tap the symbol it wears, or press keys 1 to 5. Got one wrong? Undo the last tap.

**The orb** gets warmer with every glance, so you can feel it closing in.

**The reveal** pauses to focus, then names your number. If one of your taps slipped, it often notices and asks for one more look before it answers.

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
