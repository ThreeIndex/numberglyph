/**
 * Tiny Web Audio synth: short enveloped tones, so the game needs no audio files.
 * Layer: lib (no React, no constants; tones are passed in).
 */

/** Gain can't ramp exponentially to 0, so envelopes start and end just above it. */
const SILENCE = 0.0001
const ATTACK_S = 0.01

/**
 * @typedef {Object} Tone
 * @property {number} frequency Hz.
 * @property {number} durationS Length including the fade-out.
 * @property {number} gain Peak volume, 0–1.
 * @property {number} [offsetS=0] Delay from now, for arpeggios.
 * @property {OscillatorType} [type='sine']
 */

/**
 * Schedules every tone on the context's clock, so a chord or arpeggio stays in time
 * even if the main thread is busy.
 *
 * @param {BaseAudioContext} context
 * @param {ReadonlyArray<Tone>} tones
 */
export function playTones(context, tones) {
  const now = context.currentTime
  for (const { frequency, durationS, gain, offsetS = 0, type = 'sine' } of tones) {
    const start = now + offsetS
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, start)
    envelope.gain.setValueAtTime(SILENCE, start)
    envelope.gain.exponentialRampToValueAtTime(gain, start + ATTACK_S)
    envelope.gain.exponentialRampToValueAtTime(SILENCE, start + durationS)
    oscillator.connect(envelope).connect(context.destination)
    oscillator.start(start)
    oscillator.stop(start + durationS)
  }
}
