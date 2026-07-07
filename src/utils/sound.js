let ctx

function getContext() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

function tone(freq, start, duration, gainValue = 0.15, type = 'sine') {
  const audio = getContext()
  if (audio.state === 'suspended') audio.resume()
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(gainValue, audio.currentTime + start)
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + start + duration)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start(audio.currentTime + start)
  osc.stop(audio.currentTime + start + duration)
}

export function playCorrect() {
  tone(523.25, 0, 0.12) // C5
  tone(659.25, 0.1, 0.12) // E5
  tone(783.99, 0.2, 0.22) // G5
}

export function playIncorrect() {
  // Mid-range + triangle wave so it stays audible on small phone speakers,
  // which reproduce low bass (the previous A3/G3 sine tones) very poorly.
  tone(392, 0, 0.16, 0.2, 'triangle') // G4
  tone(329.63, 0.13, 0.24, 0.2, 'triangle') // E4
}
