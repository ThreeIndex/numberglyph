/**
 * One glance: the numbers 1–100 in order, each wearing a colour-and-shape symbol. The
 * player finds their number at once and taps the symbol it wears. Nothing to search,
 * nothing to add up.
 * Layer: features/game.
 */
import { SYMBOL_COPY } from '@/constants/copy.js'
import { GRID_COLUMNS } from '@/constants/game.js'
import { PALETTE } from '@/constants/palette.js'
import { Badge, Button, ShapeMark } from '@/components/ui/index.js'
import { NUMBERS } from '@/engine/index.js'
import { cn } from '@/lib/cn.js'
import MindOrb from './MindOrb.jsx'

function NumberGrid({ symbolOf, isExtra }) {
  return (
    <ol
      aria-label={SYMBOL_COPY.GRID_LABEL}
      className="grid gap-[clamp(0.15rem,0.6dvh,0.375rem)]"
      style={{ gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))` }}
    >
      {NUMBERS.map((number) => {
        const symbol = symbolOf.get(number)
        const color = PALETTE[symbol]
        return (
          <li
            key={number}
            aria-label={color ? SYMBOL_COPY.cellLabel(number, color) : String(number)}
            className={cn(
              'flex h-[clamp(1.5rem,4.2dvh,2.5rem)] items-center justify-center gap-1 rounded-md border text-xs font-bold tabular-nums md:rounded-lg md:text-sm',
              color
                ? cn('border-field/10 bg-ink-soft/70', color.textClass)
                : 'border-transparent text-muted/40',
              isExtra && color && 'motion-safe:animate-pop-in',
            )}
          >
            {number}
            {color && <ShapeMark shape={color.shape} className="size-2 md:size-2.5" />}
          </li>
        )
      })}
    </ol>
  )
}

/**
 * @param {Object} props
 * @param {import('@/engine/deck.js').Card} props.card
 * @param {number} props.confidence 0–1.
 * @param {(symbol: number) => void} props.onAnswer
 * @param {() => void} props.onBack
 * @param {() => void} props.onRestart A fresh game, for when there is no tap to undo.
 * @param {boolean} props.canUndo
 */
export default function SymbolPanel({ card, confidence, onAnswer, onBack, onRestart, canUndo }) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-3 md:flex-row md:items-center md:gap-10">
      <div className="flex w-full flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Badge tone={card.isExtra ? 'coral' : 'volt'}>
            {card.isExtra ? SYMBOL_COPY.EXTRA_EYEBROW : SYMBOL_COPY.eyebrow(card.round)}
          </Badge>
          <h2 className="font-display text-xl leading-tight font-extrabold text-balance text-field md:text-3xl">
            {card.isExtra ? SYMBOL_COPY.EXTRA_QUESTION : SYMBOL_COPY.QUESTION}
          </h2>
        </div>
        <NumberGrid symbolOf={card.symbolOf} isExtra={card.isExtra} />
      </div>

      <div className="flex flex-col items-center gap-3 md:w-60 md:gap-4">
        <MindOrb confidence={confidence} className="hidden md:flex" />
        <div
          role="group"
          aria-label={SYMBOL_COPY.CHOICES_LABEL}
          className="grid w-full grid-cols-5 gap-2 md:grid-cols-1"
        >
          {PALETTE.map((color, symbol) => {
            const isAvailable = card.symbols.includes(symbol)
            return (
              <button
                key={color.key}
                type="button"
                disabled={!isAvailable}
                data-autofocus={symbol === card.symbols[0] || undefined}
                onClick={() => onAnswer(symbol)}
                aria-keyshortcuts={String(symbol + 1)}
                aria-label={SYMBOL_COPY.symbolName(color)}
                className={cn(
                  'flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-2xl border border-field/20 px-3 py-2 font-semibold text-field transition select-none hover:border-field hover:bg-field/10 focus-visible:ring-2 focus-visible:ring-volt focus-visible:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-25 md:justify-start',
                )}
              >
                <ShapeMark shape={color.shape} className={cn('size-6', color.textClass)} />
                <span className="hidden md:inline">{SYMBOL_COPY.symbolName(color)}</span>
                <span className="ml-auto hidden text-[10px] font-normal opacity-60 md:inline">
                  {symbol + 1}
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex w-full flex-col items-center gap-2">
          <Button variant="quiet" size="sm" onClick={canUndo ? onBack : onRestart}>
            ← {canUndo ? SYMBOL_COPY.UNDO : SYMBOL_COPY.RESTART}
          </Button>
          <Badge className="hidden text-center md:inline-flex">{SYMBOL_COPY.KEYBOARD_HINT}</Badge>
        </div>
      </div>
    </div>
  )
}
