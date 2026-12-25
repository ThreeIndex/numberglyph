import { describe, expect, it } from 'vitest'
import { ROUNDS, STEP } from '@/constants/game.js'
import { LINKS } from '@/constants/ui.js'
import { codesFor, nextStep } from '@/engine/index.js'
import { wrongGuessReportBody, wrongGuessReportUrl } from '@/features/game/wrongGuessReport.js'

const SEED = 2024
const NUMBER = 58
const answers = [...codesFor(SEED).get(NUMBER)]

describe('wrong guess report', () => {
  it('opens a pre-filled new issue on the project tracker', () => {
    const url = new URL(wrongGuessReportUrl({ seed: SEED, answers, number: NUMBER }))
    expect(`${url.origin}${url.pathname}`).toBe(`${LINKS.ISSUES}/new`)
    expect(url.searchParams.get('title')).toContain(String(NUMBER))
    expect(url.searchParams.get('labels')).toBe('bug')
    expect(url.searchParams.get('body')).toBe(
      wrongGuessReportBody({ seed: SEED, answers, number: NUMBER }),
    )
  })

  it('names every tap the way the player saw it, extra looks included', () => {
    const body = wrongGuessReportBody({ seed: SEED, answers: [0, 1, 2, 4], number: 9 })
    expect(body).toContain('1. Glance I of III: Teal circle')
    expect(body).toContain('3. Glance III of III: Volt square')
    expect(body).toContain('4. One more look: ')
  })

  it('carries enough to replay the exact game', () => {
    const body = wrongGuessReportBody({ seed: SEED, answers, number: NUMBER })
    const replay = body.match(/Seed `(\d+)`, taps `\[([\d, ]+)\]`/)
    const seed = Number(replay[1])
    const taps = replay[2].split(', ').map(Number)
    expect(taps).toHaveLength(ROUNDS)
    expect(nextStep(seed, taps)).toEqual({ type: STEP.REVEAL, number: NUMBER, sensedSlip: false })
  })
})
