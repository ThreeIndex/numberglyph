import { describe, expect, it } from 'vitest'
import { DIRECTION, PHASE, STEP, SYMBOL_COUNT } from '@/constants/game.js'
import { NUMBERS, codesFor, nextStep } from '@/engine/index.js'
import { ACTION, createInitialState, gameReducer } from '@/hooks/gameReducer.js'

const answer = (symbol) => ({ type: ACTION.ANSWER, payload: { symbol } })

describe('undo from the reveal', () => {
  /** Taps honestly for `number`, except one main-round tap replaced by `misTap`. */
  function playToReveal(seed, number, misTap = null) {
    let state = gameReducer(createInitialState(seed), { type: ACTION.START })
    let step = nextStep(state.seed, state.answers)
    let lastCard = null
    while (step.type === STEP.CARD) {
      lastCard = step
      const { card } = step
      let symbol = card.symbolOf.get(number) ?? card.symbols[0]
      if (misTap && card.round === misTap.round) symbol = misTap.symbol
      state = gameReducer(state, answer(symbol))
      step = nextStep(state.seed, state.answers)
    }
    return { state, step, lastCard }
  }

  it('returns to the exact final glance after an honest reveal', () => {
    const { state, step, lastCard } = playToReveal(42, 37)
    expect(step).toEqual({ type: STEP.REVEAL, number: 37, sensedSlip: false })

    const undone = gameReducer(state, { type: ACTION.BACK })
    expect(undone.phase).toBe(PHASE.PLAYING)
    expect(undone.direction).toBe(DIRECTION.BACKWARD)
    expect(nextStep(undone.seed, undone.answers)).toEqual(lastCard)
  })

  it('returns to the last extra look after a sensed slip, and can still reach the number', () => {
    const seed = 42
    const codes = codesFor(seed)
    let sensed = null
    for (const number of NUMBERS) {
      for (let symbol = 0; symbol < SYMBOL_COUNT && !sensed; symbol += 1) {
        if (symbol === codes.get(number)[0]) continue
        const result = playToReveal(seed, number, { round: 0, symbol })
        if (result.step.sensedSlip) sensed = { number, ...result }
      }
      if (sensed) break
    }
    expect(sensed).not.toBeNull()

    const undone = gameReducer(sensed.state, { type: ACTION.BACK })
    const back = nextStep(undone.seed, undone.answers)
    expect(back).toEqual(sensed.lastCard)
    expect(back.card.isExtra).toBe(true)

    const redone = gameReducer(undone, answer(back.card.symbolOf.get(sensed.number)))
    expect(nextStep(redone.seed, redone.answers)).toEqual(sensed.step)
    expect(sensed.step.number).toBe(sensed.number)
  })
})
