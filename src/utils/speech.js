// Uses the browser's built-in SpeechSynthesis API to read words aloud.
// This avoids shipping large recorded-voice audio assets while still giving
// every drawing a real "tap to hear" voice button.
function pickVoice() {
  const voices = window.speechSynthesis?.getVoices() || []
  return (
    voices.find((v) => /en(-|_)(US|GB)/i.test(v.lang) && /female|child|samantha|zira/i.test(v.name)) ||
    voices.find((v) => /en/i.test(v.lang)) ||
    voices[0] ||
    null
  )
}

export function speak(text, { rate = 0.9, pitch = 1.15, volume = 1 } = {}) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.rate = rate
  utter.pitch = pitch
  utter.volume = volume
  const voice = pickVoice()
  if (voice) utter.voice = voice
  window.speechSynthesis.speak(utter)
}

export function speakName(name) {
  speak(name, { rate: 0.85, pitch: 1.2 })
}

export function speakEncouragement(name, itemName) {
  const lines = [
    `Amazing! You completed the ${itemName}!`,
    `Wonderful job, ${name}!`,
    `You're a super artist!`,
    `Fantastic drawing, ${name}!`
  ]
  const line = lines[Math.floor(Math.random() * lines.length)]
  speak(line, { rate: 0.95, pitch: 1.25 })
}

// Warm up voice list (Chrome loads voices asynchronously).
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => pickVoice()
}
