import { describe, expect, it } from 'vitest'
import { isFocusLost } from '@/hooks/useRestoreFocus.js'

const body = { isConnected: true }

describe('isFocusLost', () => {
  it('is true when focus fell back to the page', () => {
    expect(isFocusLost({ body, activeElement: body })).toBe(true)
    expect(isFocusLost({ body, activeElement: null })).toBe(true)
  })

  it('is true when the focused element was removed', () => {
    expect(isFocusLost({ body, activeElement: { isConnected: false } })).toBe(true)
  })

  it('leaves focus the player put on a control that is still there', () => {
    expect(isFocusLost({ body, activeElement: { isConnected: true } })).toBe(false)
  })
})
