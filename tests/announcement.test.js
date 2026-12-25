import { describe, expect, it } from 'vitest'
import { PHASE, STEP } from '@/constants/game.js'
import { nextStep } from '@/engine/index.js'
import { announcementFor } from '@/features/game/announcement.js'

const card = (round, isExtra = false) => ({
  type: STEP.CARD,
  card: { round, isExtra, symbolOf: new Map(), symbols: [] },
  confidence: 0,
})
const reveal = (sensedSlip) => ({ type: STEP.REVEAL, number: 37, sensedSlip })

describe('announcementFor', () => {
  it('stays silent on the intro', () => {
    expect(announcementFor({ panel: PHASE.INTRO, step: null, isNumberShown: false })).toBe('')
  })

  it('names the glance, so every glance is read out even though the question repeats', () => {
    const said = [0, 1, 2].map((round) =>
      announcementFor({ panel: STEP.CARD, step: card(round), isNumberShown: false }),
    )
    expect(said[0]).toBe('Glance I of III. What is your number wearing?')
    expect(new Set(said).size).toBe(3)
  })

  it('numbers the extra looks', () => {
    const first = announcementFor({ panel: STEP.CARD, step: card(3, true), isNumberShown: false })
    const second = announcementFor({ panel: STEP.CARD, step: card(4, true), isNumberShown: false })
    expect(first).toMatch(/^One more look, 1\./)
    expect(second).not.toBe(first)
  })

  it('announces the suspense, then the number and the verdict', () => {
    const panel = STEP.REVEAL
    expect(announcementFor({ panel, step: reveal(false), isNumberShown: false })).toBe('Focusing…')
    expect(announcementFor({ panel, step: reveal(false), isNumberShown: true })).toBe(
      'You are thinking of 37. Read from the stars alone.',
    )
    expect(announcementFor({ panel, step: reveal(true), isNumberShown: true })).toMatch(/slipped/)
  })

  it('works with real engine steps', () => {
    const step = nextStep(9, [])
    expect(announcementFor({ panel: step.type, step, isNumberShown: false })).toMatch(/^Glance I/)
  })
})
