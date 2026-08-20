let ctx = null
let musicNodes = null
let musicTimer = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

// Gentle looping xylophone-style melody, entirely generated (no audio files),
// so background music can be toggled instantly without a network/asset request.
const MELODY = [523.25, 587.33, 659.25, 523.25, 659.25, 783.99, 659.25, 587.33]

export function startBackgroundMusic(volume = 0.5) {
  const c = getCtx()
  stopBackgroundMusic()
  let step = 0
  const playNote = () => {
    const freq = MELODY[step % MELODY.length]
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    gain.gain.value = 0
    osc.connect(gain).connect(c.destination)
    const now = c.currentTime
    gain.gain.linearRampToValueAtTime(volume * 0.18, now + 0.05)
    gain.gain.linearRampToValueAtTime(0, now + 0.55)
    osc.start(now)
    osc.stop(now + 0.6)
    step += 1
  }
  playNote()
  musicTimer = setInterval(playNote, 650)
  musicNodes = true
}

export function stopBackgroundMusic() {
  if (musicTimer) clearInterval(musicTimer)
  musicTimer = null
  musicNodes = null
}

export function playSuccessChime(volume = 0.6) {
  const c = getCtx()
  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((freq, i) => {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    osc.connect(gain).connect(c.destination)
    const start = c.currentTime + i * 0.12
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(volume, start + 0.03)
    gain.gain.linearRampToValueAtTime(0, start + 0.35)
    osc.start(start)
    osc.stop(start + 0.4)
  })
}

export function playTapSound(volume = 0.4) {
  const c = getCtx()
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = 'sine'
  osc.frequency.value = 880
  osc.connect(gain).connect(c.destination)
  const now = c.currentTime
  gain.gain.setValueAtTime(volume, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
  osc.start(now)
  osc.stop(now + 0.15)
}
