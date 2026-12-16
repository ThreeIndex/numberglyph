import { describe, expect, it } from 'vitest'
import { DIRECTION, PHASE, STEP, SYMBOL_COUNT } from '@/constants/game.js'
import { nextStep } from '@/engine/deck.js'
import { ACTION, createInitialState, gameReducer, isGameState } from '@/hooks/gameReducer.js'

const playing = () => gameReducer(createInitialState(42), { type: ACTION.START })
const answer = (symbol, round = 0, seed = 42) => ({
  type: ACTION.ANSWER,
  payload: { symbol, round, seed },
})

describe('gameReducer', () => {
  it('starts a game from the intro only', () => {
    const state = playing()
    expect(state.phase).toBe(PHASE.PLAYING)
    expect(gameReducer(state, { type: ACTION.START })).toBe(state)
  })

  it('records the tapped symbols while playing', () => {
    const state = gameReducer(gameReducer(playing(), answer(2)), answer(0, 1))
    expect(state.answers).toEqual([2, 0])
    expect(state.direction).toBe(DIRECTION.FORWARD)
  })

  it('ignores malformed answers and answers on the intro', () => {
    const state = playing()
    expect(gameReducer(state, answer(5))).toBe(state)
    expect(gameReducer(state, answer('1'))).toBe(state)
    const intro = createInitialState(1)
    expect(gameReducer(intro, answer(1))).toBe(intro)
  })

  it('ignores queued answers from an old card or a previous game', () => {
    const first = gameReducer(playing(), answer(2))
    expect(gameReducer(first, answer(2))).toBe(first)
    expect(gameReducer(first, answer(1, 1, 7))).toBe(first)
    expect(gameReducer(first, answer(1, 1)).answers).toEqual([2, 1])
  })

  it('rejects answers after the reveal and unavailable symbols on extra cards', () => {
    let reveal
    let extra
    for (let a = 0; a < SYMBOL_COUNT; a += 1) {
      for (let b = 0; b < SYMBOL_COUNT; b += 1) {
        for (let c = 0; c < SYMBOL_COUNT; c += 1) {
          const answers = [a, b, c]
          const step = nextStep(42, answers)
          if (step.type === STEP.REVEAL) reveal = answers
          else extra = answers
        }
      }
    }
    const revealed = { ...playing(), answers: reveal }
    expect(gameReducer(revealed, answer(0, 3))).toBe(revealed)

    const extraStep = nextStep(42, extra)
    const narrowed = [...extra, extraStep.card.symbols[0]]
    const next = nextStep(42, narrowed)
    const unavailable = Array.from({ length: SYMBOL_COUNT }, (_, symbol) => symbol).find(
      (symbol) => !next.card.symbols.includes(symbol),
    )
    const state = { ...playing(), answers: narrowed }
    expect(gameReducer(state, answer(unavailable, narrowed.length))).toBe(state)
    expect(gameReducer(state, answer(next.card.symbols[0], narrowed.length))).not.toBe(state)
  })

  it('undoes the last answer, then returns to the intro', () => {
    const one = gameReducer(playing(), answer(1))
    const undone = gameReducer(one, { type: ACTION.BACK })
    expect(undone.answers).toEqual([])
    expect(undone.direction).toBe(DIRECTION.BACKWARD)
    expect(gameReducer(undone, { type: ACTION.BACK }).phase).toBe(PHASE.INTRO)
  })

  it('resets to a fresh game with a new seed', () => {
    const state = gameReducer(gameReducer(playing(), answer(1)), {
      type: ACTION.RESET,
      payload: { seed: 7 },
    })
    expect(state).toEqual(createInitialState(7))
    expect(gameReducer(state, { type: ACTION.RESET, payload: { seed: -1 } })).toBe(state)
  })

  it('validates restored state', () => {
    expect(isGameState(gameReducer(playing(), answer(1)))).toBe(true)
    expect(isGameState({ ...playing(), answers: [7] })).toBe(false)
    expect(isGameState({ ...playing(), phase: 'WON' })).toBe(false)
    expect(isGameState(null)).toBe(false)
  })
})
