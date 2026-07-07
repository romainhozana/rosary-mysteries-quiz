let ctx

function getContext() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

function tone(freq, start, duration, gainValue = 0.15) {
  const audio = getContext()
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'sine'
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
  tone(220, 0, 0.18, 0.12) // A3
  tone(196, 0.14, 0.22, 0.12) // G3
}
