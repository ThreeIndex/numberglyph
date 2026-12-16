import { describe, expect, it } from 'vitest'
import { DIRECTION, PHASE } from '@/constants/game.js'
import { nextStep } from '@/engine/index.js'
import { ACTION, createInitialState, gameReducer, isGameState } from '@/hooks/gameReducer.js'

const playing = () => gameReducer(createInitialState(42), { type: ACTION.START })
const answer = (symbol) => ({ type: ACTION.ANSWER, payload: { symbol } })

describe('gameReducer', () => {
  it('starts a game from the intro only', () => {
    const state = playing()
    expect(state.phase).toBe(PHASE.PLAYING)
    expect(gameReducer(state, { type: ACTION.START })).toBe(state)
  })

  it('records the tapped symbols while playing', () => {
    const state = gameReducer(gameReducer(playing(), answer(2)), answer(0))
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

  it('undoes the last answer, then returns to the intro', () => {
    const one = gameReducer(playing(), answer(1))
    const undone = gameReducer(one, { type: ACTION.BACK })
    expect(undone.answers).toEqual([])
    expect(undone.direction).toBe(DIRECTION.BACKWARD)
    expect(gameReducer(undone, { type: ACTION.BACK }).phase).toBe(PHASE.INTRO)
  })

  it('restores the previous round grid when undoing from round two', () => {
    const seed = 42
    const firstRound = nextStep(seed, [])
    const firstAnswer = firstRound.card.symbolOf.get(17)
    const state = gameReducer(playing(), answer(firstAnswer))

    const undone = gameReducer(state, { type: ACTION.BACK })
    expect(undone.answers).toEqual([])
    expect(undone.direction).toBe(DIRECTION.BACKWARD)
    expect(nextStep(undone.seed, undone.answers)).toEqual(firstRound)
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
