/**
 * The payoff: the orb focuses, then the number appears. If the player slipped (or lied)
 * once, Numberglyph says it saw through it.
 * Layer: features/game.
 */
import { useEffect, useState } from 'react'
import { REPORT_COPY, REVEAL_COPY, SYMBOL_COPY } from '@/constants/copy.js'
import { TIMING_MS } from '@/constants/game.js'
import { Badge, Button } from '@/components/ui/index.js'
import { useReducedMotion } from '@/hooks/index.js'
import MindOrb from './MindOrb.jsx'

/**
 * @param {Object} props
 * @param {number} props.number
 * @param {boolean} props.sensedSlip
 * @param {() => void} props.onPlayAgain
 * @param {() => void} props.onBack Drops the last tap, back to the final glance.
 * @param {string} props.reportUrl Opens a pre-filled "wrong guess" issue on GitHub.
 * @param {(isRevealed: boolean) => void} props.onRevealChange Lets the stage start confetti.
 */
export default function RevealPanel({
  number,
  sensedSlip,
  onPlayAgain,
  onBack,
  reportUrl,
  onRevealChange,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [isRevealed, setIsRevealed] = useState(prefersReducedMotion)

  useEffect(() => {
    if (isRevealed) return undefined
    const timerId = setTimeout(() => setIsRevealed(true), TIMING_MS.REVEAL_SUSPENSE)
    return () => clearTimeout(timerId)
  }, [isRevealed])

  useEffect(() => {
    onRevealChange(isRevealed)
  }, [isRevealed, onRevealChange])

  // The stage keeps its own copy of isRevealed; clear it on unmount (undo, play again) so
  // the next reveal never starts with confetti and shortcuts already on.
  useEffect(() => () => onRevealChange(false), [onRevealChange])

  if (!isRevealed) {
    return (
      <div className="flex flex-col items-center gap-6">
        <MindOrb confidence={1} size="lg" showMood={false} />
        <Badge tone="volt" as="p">
          {REVEAL_COPY.FOCUSING}
        </Badge>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-[clamp(0.75rem,3dvh,2rem)] text-center">
      <Badge tone="volt" shape="chip" as="p">
        {REVEAL_COPY.EYEBROW}
      </Badge>
      <p className="font-display text-[clamp(5rem,22dvh,13rem)] leading-none font-extrabold text-volt tabular-nums [text-shadow:0_0_60px_rgb(212_255_58/0.45)] motion-safe:animate-pop-in">
        {number}
      </p>
      <p className="text-lg text-field motion-safe:animate-fade-in">
        {sensedSlip ? REVEAL_COPY.SLIP : REVEAL_COPY.HONEST}
      </p>
      <div className="flex flex-col items-center gap-2">
        <Button size="lg" onClick={onPlayAgain} data-autofocus>
          {REVEAL_COPY.PLAY_AGAIN}
        </Button>
        <Button variant="quiet" size="sm" onClick={onBack} aria-keyshortcuts="ArrowLeft">
          ← {SYMBOL_COPY.UNDO}
        </Button>
        <Badge className="hidden md:inline-flex">{REVEAL_COPY.KEYBOARD_HINT}</Badge>
        <Button variant="quiet" size="sm" href={reportUrl} target="_blank" rel="noreferrer">
          {REPORT_COPY.LINK} <span aria-hidden="true">↗</span>
        </Button>
      </div>
    </div>
  )
}
