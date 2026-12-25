/**
 * The one hook the game UI talks to. It wires the pure reducer to persistence, asks the
 * engine for the next step, and exposes intention-named actions instead of raw dispatch.
 * Layer: hooks.
 */
import { useCallback, useMemo } from 'react'
import { PHASE, STEP, STORAGE_KEY } from '@/constants/game.js'
import { nextStep } from '@/engine/index.js'
import { createSeed } from '@/lib/rng.js'
import { ACTION, createInitialState, gameReducer, isGameState } from './gameReducer.js'
import { usePersistedReducer } from './usePersistedReducer.js'

const NO_CUES = Object.freeze({ tap: () => {}, undo: () => {} })

function createFreshGame() {
  return createInitialState(createSeed())
}

/**
 * @param {{ tap: (symbol: number) => void, undo: () => void }} [cues] Sound and haptics
 *   for accepted taps and undos, so keyboard and pointer play sound the same.
 * @returns {{
 *   state: object,
 *   step: import('@/engine/deck.js').Step | null,
 *   actions: Record<string, Function>,
 * }}
 */
export function useGame(cues = NO_CUES) {
  const [state, dispatch] = usePersistedReducer(
    gameReducer,
    STORAGE_KEY,
    createFreshGame,
    isGameState,
  )

  // Derived, never stored: a refresh or an undo simply recomputes it.
  const step = useMemo(
    () => (state.phase === PHASE.PLAYING ? nextStep(state.seed, state.answers) : null),
    [state.phase, state.seed, state.answers],
  )

  const start = useCallback(() => dispatch({ type: ACTION.START }), [dispatch])
  const back = useCallback(() => {
    if (state.phase === PHASE.PLAYING) cues.undo()
    dispatch({ type: ACTION.BACK })
  }, [cues, dispatch, state.phase])
  const answer = useCallback(
    (symbol) => {
      if (step?.type !== STEP.CARD || !step.card.symbols.includes(symbol)) return
      cues.tap(symbol)
      dispatch({ type: ACTION.ANSWER, payload: { symbol } })
    },
    [cues, dispatch, step],
  )
  const playAgain = useCallback(
    () => dispatch({ type: ACTION.RESET, payload: { seed: createSeed() } }),
    [dispatch],
  )

  const actions = useMemo(
    () => ({ start, answer, back, playAgain }),
    [start, answer, back, playAgain],
  )

  return { state, step, actions }
}
