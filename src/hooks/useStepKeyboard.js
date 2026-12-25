/**
 * Global keyboard shortcuts for the stepper: 1–9 pick an answer, Enter / → go forward,
 * Backspace / ← go back.
 * Layer: hooks.
 */
import { useEffect, useRef } from 'react'

const FORWARD_KEYS = new Set(['Enter', 'ArrowRight'])
const BACK_KEYS = new Set(['Backspace', 'ArrowLeft'])
const PICK_KEY = /^[1-9]$/

/**
 * True for presses that are never shortcuts: a held key's auto-repeat (holding 1 would
 * otherwise answer every glance, holding ← would undo every tap) and modifier chords
 * such as Ctrl+R that belong to the browser.
 *
 * @param {Pick<KeyboardEvent, 'repeat' | 'altKey' | 'ctrlKey' | 'metaKey'>} event
 * @returns {boolean}
 */
export function isRepeatOrChord(event) {
  return event.repeat || event.altKey || event.ctrlKey || event.metaKey
}

/**
 * True when the key press belongs to something else: a text field the user is typing
 * in, or a focused button/link where Enter already triggers a native click (handling it
 * here too would fire the action twice).
 *
 * @param {KeyboardEvent} event
 * @returns {boolean}
 */
function shouldIgnore(event) {
  if (event.defaultPrevented || isRepeatOrChord(event)) return true
  const target = event.target
  if (!(target instanceof Element)) return false
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  ) {
    return true
  }
  return event.key === 'Enter' && Boolean(target.closest('button, a, summary, [role="button"]'))
}

/**
 * Handlers that are undefined are simply not bound, so each phase passes only the
 * shortcuts that make sense for it.
 *
 * @param {Object} handlers
 * @param {boolean} handlers.isEnabled Master switch (e.g. off while the reveal animates).
 * @param {(index: number) => void} [handlers.onPick] Receives the 0-based choice index.
 * @param {() => void} [handlers.onNext]
 * @param {() => void} [handlers.onBack]
 */
export function useStepKeyboard({ isEnabled, onPick, onNext, onBack }) {
  // Keep the latest handlers in a ref so the listener is attached once, not every render.
  const handlersRef = useRef({ onPick, onNext, onBack })
  useEffect(() => {
    handlersRef.current = { onPick, onNext, onBack }
  })

  useEffect(() => {
    if (!isEnabled) return undefined

    function handleKeyDown(event) {
      if (shouldIgnore(event)) return
      const { onPick: pick, onNext: next, onBack: back } = handlersRef.current

      if (PICK_KEY.test(event.key) && pick) {
        pick(Number(event.key) - 1)
      } else if (FORWARD_KEYS.has(event.key) && next) {
        next()
      } else if (BACK_KEYS.has(event.key) && back) {
        back()
      } else {
        return
      }
      event.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isEnabled])
}
