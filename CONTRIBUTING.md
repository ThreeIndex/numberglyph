# Contributing to Numberglyph

Thanks for helping out. Bug reports, ideas and pull requests are all welcome.

## Setup

Requires Node 20 or newer.

```bash
git clone https://github.com/ThreeIndex-Solutions/numberglyph.git
cd numberglyph
npm install
npm run dev
```

## Before you open a pull request

These three commands must pass:

```bash
npm run format
npm run lint
npm test
```

The engine in `src/engine/deck.js` stays pure: no browser APIs, no side effects, and a given seed and set of taps always give the same result. Changes to it need matching tests in `tests/deck.test.js`.

## Pull requests

- Keep each pull request focused on one change.
- Describe what changed and why.
- Add or update tests when behaviour changes.
- By contributing you agree that your work is released under the [MIT License](LICENSE).

## Reporting a wrong guess

Open an issue with the number you had in mind and the symbols you tapped in each glance.

## Security

Please do not report security problems in public issues. See [SECURITY.md](SECURITY.md).
