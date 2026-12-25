/**
 * The full-viewport game stage. Owns the game hook, maps the phase and the engine's next
 * step to a panel, and binds per-panel keyboard shortcuts. Everything below it is
 * presentational.
 * Layer: features/game.
 */
import { useEffect, useRef, useState } from 'react'
import { BRAND, FEEDBACK_COPY, SCROLL_CUE, SYMBOL_COPY } from '@/constants/copy.js'
import { DIRECTION, PHASE, STEP, SYMBOL_COUNT } from '@/constants/game.js'
import { INFO_SECTION_ID } from '@/constants/ui.js'
import { Button } from '@/components/ui/index.js'
import { useFeedback, useGame, useRestoreFocus, useStepKeyboard } from '@/hooks/index.js'
import { cn } from '@/lib/cn.js'
import Confetti from './Confetti.jsx'
import IntroPanel from './IntroPanel.jsx'
import RevealPanel from './RevealPanel.jsx'
import SymbolPanel from './SymbolPanel.jsx'
import { announcementFor } from './announcement.js'
import { wrongGuessReportUrl } from './wrongGuessReport.js'

const SLIDE_CLASSES = Object.freeze({
  [DIRECTION.FORWARD]: 'motion-safe:animate-slide-in-right',
  [DIRECTION.BACKWARD]: 'motion-safe:animate-slide-in-left',
})

/** Soft, slowly drifting colour blobs behind the stage. */
const BACKDROP_BLOBS = Object.freeze([
  '-top-[15vmax] -left-[10vmax] bg-violet/25',
  'top-[30%] -right-[15vmax] bg-sky/20 [animation-delay:-6s]',
  '-bottom-[20vmax] left-[20%] bg-coral/15 [animation-delay:-12s]',
])

function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {BACKDROP_BLOBS.map((blobClasses) => (
        <span
          key={blobClasses}
          className={cn(
            'absolute size-[45vmax] rounded-full blur-3xl motion-safe:animate-drift',
            blobClasses,
          )}
        />
      ))}
    </div>
  )
}

function Wordmark() {
  return (
    <div className="flex flex-col">
      <span className="font-display text-xl leading-none font-extrabold text-field md:text-2xl">
        {BRAND.PREFIX}
        <span className="text-volt">{BRAND.ACCENT}</span>
      </span>
      <span className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-muted uppercase">
        {BRAND.TAGLINE}
      </span>
    </div>
  )
}

/** A switch, so assistive tech reads one stable name ("Sound") plus its on/off state. */
function SoundToggle({ isEnabled, onToggle }) {
  return (
    <Button variant="quiet" size="sm" role="switch" aria-checked={isEnabled} onClick={onToggle}>
      {FEEDBACK_COPY.LABEL}
      <span
        aria-hidden="true"
        className={cn(
          'rounded-full border px-2 py-0.5 text-[10px]',
          isEnabled ? 'border-volt text-volt' : 'border-field/25 text-muted',
        )}
      >
        {isEnabled ? FEEDBACK_COPY.ON : FEEDBACK_COPY.OFF}
      </span>
    </Button>
  )
}

function ScrollCue() {
  return (
    <a
      href={`#${INFO_SECTION_ID}`}
      className="mx-auto mb-2 flex shrink-0 flex-col items-center gap-1 rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-muted uppercase transition hover:text-volt focus-visible:ring-2 focus-visible:ring-volt focus-visible:outline-none"
    >
      {SCROLL_CUE}
      <span aria-hidden="true" className="text-base motion-safe:animate-bob">
        ↓
      </span>
    </a>
  )
}

export default function GameWindow() {
  const feedback = useFeedback()
  const { state, step, actions } = useGame(feedback)
  const { phase, answers, direction } = state
  const [isRevealed, setIsRevealed] = useState(false)

  const panel = phase === PHASE.PLAYING ? step.type : phase
  const isNumberShown = panel === STEP.REVEAL && isRevealed

  const { reveal: playReveal } = feedback
  useEffect(() => {
    if (isNumberShown) playReveal()
  }, [isNumberShown, playReveal])

  const keyboardByPanel = {
    [PHASE.INTRO]: { onNext: actions.start },
    [STEP.CARD]: {
      onPick: (index) => index < SYMBOL_COUNT && actions.answer(index),
      onBack: actions.back,
    },
    [STEP.REVEAL]: isRevealed ? { onNext: actions.playAgain, onBack: actions.back } : {},
  }
  useStepKeyboard({ isEnabled: true, ...keyboardByPanel[panel] })

  // The key forces a remount per step, which restarts the slide-in animation.
  const panelKey = phase === PHASE.PLAYING ? `${panel}-${answers.length}` : phase
  const panelRef = useRef(null)
  // The reveal's buttons only appear after the suspense, so that counts as a change too.
  useRestoreFocus(panelRef, `${panelKey}:${isNumberShown}`)

  function renderPanel() {
    switch (panel) {
      case PHASE.INTRO:
        return <IntroPanel onStart={actions.start} />
      case STEP.CARD:
        return (
          <SymbolPanel
            card={step.card}
            confidence={step.confidence}
            onAnswer={actions.answer}
            onBack={actions.back}
            onRestart={actions.playAgain}
            canUndo={answers.length > 0}
          />
        )
      case STEP.REVEAL:
        return (
          <RevealPanel
            number={step.number}
            sensedSlip={step.sensedSlip}
            onPlayAgain={actions.playAgain}
            onBack={actions.back}
            reportUrl={wrongGuessReportUrl({ seed: state.seed, answers, number: step.number })}
            onRevealChange={setIsRevealed}
          />
        )
      default:
        return null
    }
  }

  return (
    <section
      aria-label={`${BRAND.PREFIX}${BRAND.ACCENT}`}
      className="relative isolate flex h-dvh min-h-[30rem] flex-col overflow-hidden"
    >
      <Backdrop />
      {/* Lives at stage level: the panel wrapper's slide transform would otherwise clip it. */}
      {isNumberShown && <Confetti />}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {announcementFor({ panel, step, isNumberShown })}
      </p>

      <header className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6">
        <Wordmark />
        <div className="flex items-center gap-1">
          <SoundToggle isEnabled={feedback.isEnabled} onToggle={feedback.toggle} />
          {phase !== PHASE.INTRO && (
            <Button variant="quiet" size="sm" onClick={actions.playAgain}>
              {SYMBOL_COPY.RESTART}
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center px-5 py-3 md:px-10 md:py-5">
        <div key={panelKey} ref={panelRef} className={cn('w-full', SLIDE_CLASSES[direction])}>
          {renderPanel()}
        </div>
      </main>

      {(phase === PHASE.INTRO || panel === STEP.REVEAL) && <ScrollCue />}
    </section>
  )
}
