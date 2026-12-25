/**
 * Sound and haptic feedback with one on/off switch, remembered across visits. Every cue
 * is best effort: no Web Audio, no vibration motor or a blocked context just means
 * silence, never an error.
 * Layer: hooks.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FEEDBACK } from '@/constants/ui.js'
import { playTones } from '@/lib/audio.js'

function readIsEnabled() {
  try {
    return globalThis.localStorage?.getItem(FEEDBACK.STORAGE_KEY) !== FEEDBACK.OFF
  } catch {
    return true
  }
}

/**
 * Browsers only allow sound and vibration after the player has interacted with the
 * page; checking first avoids a warning when a refresh lands straight on the reveal.
 */
function hasUserActivation() {
  return globalThis.navigator?.userActivation?.hasBeenActive ?? true
}

/**
 * @returns {{
 *   isEnabled: boolean,
 *   toggle: () => void,
 *   tap: (symbol: number) => void,
 *   undo: () => void,
 *   reveal: () => void,
 * }}
 */
export function useFeedback() {
  const [isEnabled, setIsEnabled] = useState(readIsEnabled)
  // Read by the cues, so they stay stable and never see a stale switch.
  const isEnabledRef = useRef(isEnabled)
  const contextRef = useRef(null)

  useEffect(() => {
    try {
      globalThis.localStorage?.setItem(FEEDBACK.STORAGE_KEY, isEnabled ? FEEDBACK.ON : FEEDBACK.OFF)
    } catch {
      // Private modes can refuse storage; the switch still works for this visit.
    }
  }, [isEnabled])

  useEffect(
    () => () => {
      contextRef.current?.close().catch(() => {})
      contextRef.current = null
    },
    [],
  )

  const play = useCallback((cue) => {
    if (!isEnabledRef.current || !hasUserActivation()) return
    try {
      globalThis.navigator?.vibrate?.(cue.vibrate)
    } catch {
      // Some browsers throw instead of ignoring an unsupported pattern.
    }
    const AudioContextClass = globalThis.AudioContext ?? globalThis.webkitAudioContext
    if (!AudioContextClass) return
    try {
      contextRef.current ??= new AudioContextClass()
      const context = contextRef.current
      if (context.state === 'suspended') context.resume().catch(() => {})
      playTones(context, cue.tones)
    } catch {
      // A context the browser refuses to start only costs the sound.
    }
  }, [])

  const toggle = useCallback(() => {
    const next = !isEnabledRef.current
    isEnabledRef.current = next
    setIsEnabled(next)
    // Turning it on is itself a gesture, so confirm with a sound right away.
    if (next) play(FEEDBACK.CUES.ON)
  }, [play])

  const tap = useCallback((symbol) => play(FEEDBACK.CUES.TAP[symbol]), [play])
  const undo = useCallback(() => play(FEEDBACK.CUES.UNDO), [play])
  const reveal = useCallback(() => play(FEEDBACK.CUES.REVEAL), [play])

  return useMemo(
    () => ({ isEnabled, toggle, tap, undo, reveal }),
    [isEnabled, toggle, tap, undo, reveal],
  )
}
