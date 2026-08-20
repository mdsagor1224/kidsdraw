import { defineStore } from 'pinia'
import { loadState, saveState } from '../utils/storage'

function defaultState() {
  return {
    musicOn: false,
    soundEffectsOn: true,
    volume: 0.5
  }
}

export const useSettingsStore = defineStore('settings', {
  state: () => loadState('settings', defaultState()),
  actions: {
    persist() {
      saveState('settings', this.$state)
    },
    toggleMusic() {
      this.musicOn = !this.musicOn
      this.persist()
    },
    toggleSoundEffects() {
      this.soundEffectsOn = !this.soundEffectsOn
      this.persist()
    },
    setVolume(v) {
      this.volume = v
      this.persist()
    }
  }
})
