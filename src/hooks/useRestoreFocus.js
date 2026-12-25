/**
 * Keeps keyboard and screen-reader players in place when a panel is swapped out. Each
 * glance remounts the whole panel, so the button that was just pressed disappears and
 * focus falls back to <body>; this moves it to the new panel's main control instead.
 * Layer: hooks.
 */
import { useEffect, useRef } from 'react'

/** Controls that may receive focus when a panel appears. */
export const AUTOFOCUS_SELECTOR = '[data-autofocus]:not(:disabled)'

/**
 * True when nothing useful holds focus: the focused element was removed, or focus is on
 * the page itself. Focus the player put somewhere that is still there is left alone.
 *
 * @param {Pick<Document, 'activeElement' | 'body'>} doc
 * @returns {boolean}
 */
export function isFocusLost(doc) {
  const active = doc.activeElement
  return !active || active === doc.body || !active.isConnected
}

/**
 * @param {import('react').RefObject<HTMLElement | null>} containerRef Wraps the current panel.
 * @param {string} changeKey Changes whenever the panel's controls are replaced.
 */
export function useRestoreFocus(containerRef, changeKey) {
  // Compare keys rather than skipping the first run: StrictMode runs mount effects twice,
  // and the page load must not grab focus.
  const previousKey = useRef(changeKey)

  useEffect(() => {
    if (previousKey.current === changeKey) return
    previousKey.current = changeKey
    if (!isFocusLost(document)) return
    containerRef.current?.querySelector(AUTOFOCUS_SELECTOR)?.focus({ preventScroll: true })
  }, [containerRef, changeKey])
}
