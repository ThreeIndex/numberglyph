import { describe, expect, it } from 'vitest'
import { isRepeatOrChord } from '@/hooks/useStepKeyboard.js'

const press = (overrides = {}) => ({
  repeat: false,
  altKey: false,
  ctrlKey: false,
  metaKey: false,
  ...overrides,
})

describe('isRepeatOrChord', () => {
  it('lets a single, plain key press through', () => {
    expect(isRepeatOrChord(press())).toBe(false)
  })

  it('ignores auto-repeat from a held key, for every shortcut', () => {
    expect(isRepeatOrChord(press({ repeat: true }))).toBe(true)
  })

  it('leaves modifier chords to the browser', () => {
    expect(isRepeatOrChord(press({ ctrlKey: true }))).toBe(true)
    expect(isRepeatOrChord(press({ metaKey: true }))).toBe(true)
    expect(isRepeatOrChord(press({ altKey: true }))).toBe(true)
  })
})
