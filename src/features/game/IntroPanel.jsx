/**
 * The invitation: picture a number, then begin.
 * Layer: features/game.
 */
import { INTRO_COPY } from '@/constants/copy.js'
import { Badge, Button } from '@/components/ui/index.js'
import MindOrb from './MindOrb.jsx'

/**
 * @param {Object} props
 * @param {() => void} props.onStart
 */
export default function IntroPanel({ onStart }) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 md:flex-row md:gap-16">
      <MindOrb confidence={0} size="lg" showMood={false} />
      <div className="flex flex-col items-center gap-4 text-center md:items-start md:gap-6 md:text-left">
        <Badge tone="volt" shape="chip">
          {INTRO_COPY.EYEBROW}
        </Badge>
        <h1 className="font-display text-4xl leading-tight font-extrabold text-balance text-field md:text-6xl">
          {INTRO_COPY.TITLE}
        </h1>
        <p className="max-w-xl text-lg text-pretty text-muted">{INTRO_COPY.BODY}</p>
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Button
            size="lg"
            onClick={onStart}
            data-autofocus
            className="motion-safe:animate-pulse-ring"
          >
            {INTRO_COPY.CTA}
          </Button>
          <Badge className="hidden md:inline-flex">{INTRO_COPY.HINT}</Badge>
        </div>
      </div>
    </div>
  )
}
