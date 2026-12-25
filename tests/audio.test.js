import { describe, expect, it } from 'vitest'
import { FEEDBACK } from '@/constants/ui.js'
import { SYMBOL_COUNT } from '@/constants/game.js'
import { playTones } from '@/lib/audio.js'

/** Records what playTones asks of the Web Audio graph. */
function fakeContext() {
  const calls = []
  const param = (name) => ({
    setValueAtTime: (value, at) => calls.push([name, 'set', value, at]),
    exponentialRampToValueAtTime: (value, at) => calls.push([name, 'ramp', value, at]),
  })
  const node = () => ({ connect: (next) => next })
  return {
    calls,
    currentTime: 10,
    destination: {},
    createOscillator: () => ({
      ...node(),
      frequency: param('frequency'),
      start: (at) => calls.push(['start', at]),
      stop: (at) => calls.push(['stop', at]),
    }),
    createGain: () => ({ ...node(), gain: param('gain') }),
  }
}

describe('playTones', () => {
  it('schedules each tone on the audio clock, offsets included', () => {
    const context = fakeContext()
    playTones(context, [
      { frequency: 440, durationS: 0.2, gain: 0.1 },
      { frequency: 660, durationS: 0.3, gain: 0.1, offsetS: 0.1 },
    ])
    expect(context.calls).toContainEqual(['frequency', 'set', 440, 10])
    expect(context.calls).toContainEqual(['frequency', 'set', 660, 10.1])
    expect(context.calls).toContainEqual(['start', 10.1])
    expect(context.calls).toContainEqual(['stop', 10.4])
  })

  it('fades in and out, never starting or ending at a click-prone full volume', () => {
    const context = fakeContext()
    playTones(context, [{ frequency: 440, durationS: 0.2, gain: 0.1 }])
    const gains = context.calls.filter(([name]) => name === 'gain').map(([, , value]) => value)
    expect(gains[0]).toBeLessThan(0.001)
    expect(gains.at(-1)).toBeLessThan(0.001)
    expect(Math.max(...gains)).toBe(0.1)
  })
})

describe('feedback cues', () => {
  it('gives every symbol its own note', () => {
    const notes = FEEDBACK.CUES.TAP.map((cue) => cue.tones[0].frequency)
    expect(notes).toHaveLength(SYMBOL_COUNT)
    expect(new Set(notes).size).toBe(SYMBOL_COUNT)
  })

  it('keeps every cue quiet', () => {
    const cues = [...FEEDBACK.CUES.TAP, FEEDBACK.CUES.UNDO, FEEDBACK.CUES.REVEAL, FEEDBACK.CUES.ON]
    for (const cue of cues) for (const tone of cue.tones) expect(tone.gain).toBeLessThanOrEqual(0.1)
  })
})
