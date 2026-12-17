import { state } from './store'
import { showToast, triggerNitroBoost } from './game'

// Tone.js is heavy and only needed after the first click, so load it lazily.
let Tone = null
let engineSynth = null

/** Called by triggerNitroBoost(): rev the engine while nitro is active. */
export function revEngine() {
  if (!state.audioOn || !engineSynth) return
  try {
    engineSynth.frequency.rampTo(145, 0.25)
    setTimeout(() => {
      if (engineSynth) engineSynth.frequency.rampTo(68, 0.6)
    }, 350)
  } catch (err) {
    // Ignore audio context timing edge cases
  }
}

export async function toggleEngineAudio() {
  try {
    if (!state.audioOn) {
      if (!Tone) Tone = await import('tone')
      await Tone.start()
      if (!engineSynth) {
        const filter = new Tone.Filter(240, 'lowpass').toDestination()
        engineSynth = new Tone.Oscillator(68, 'sawtooth').connect(filter)
        engineSynth.volume.value = -18
      }
      engineSynth.start()
      state.audioOn = true
      triggerNitroBoost()
    } else {
      if (engineSynth) engineSynth.stop()
      state.audioOn = false
    }
  } catch (e) {
    showToast('Engine audio was blocked by the browser. Please click again.')
  }
}
