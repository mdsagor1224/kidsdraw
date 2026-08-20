import { defineStore } from 'pinia'
import { loadState, saveState } from '../utils/storage'
import { MILESTONES, levelForXp, XP_PER_DRAWING, STARS_PER_DRAWING } from '../data/milestones'
import { TOTAL_DRAWINGS } from '../data/generateDrawings'

const AVATARS = ['🦄', '🐼', '🦁', '🐸', '🦊', '🐨', '🐰', '🐯', '🐵', '🐳']

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function defaultState() {
  return {
    name: '',
    avatar: AVATARS[0],
    photo: null,
    isSetupComplete: false,
    xp: 0,
    stars: 0,
    completedDrawings: [],
    unlockedBadges: [],
    unlockedCertificates: [],
    streak: 0,
    lastActiveDate: null
  }
}

export const useProfileStore = defineStore('profile', {
  state: () => loadState('profile', defaultState()),
  getters: {
    levelInfo: (state) => levelForXp(state.xp),
    level: (state) => levelForXp(state.xp).level,
    completedCount: (state) => state.completedDrawings.length,
    totalDrawings: () => TOTAL_DRAWINGS,
    progressPercent: (state) => Math.round((state.completedDrawings.length / TOTAL_DRAWINGS) * 100),
    availableAvatars: () => AVATARS,
    nextMilestone: (state) => MILESTONES.find((m) => m.threshold > state.completedDrawings.length) || null
  },
  actions: {
    persist() {
      saveState('profile', this.$state)
    },
    setupProfile({ name, avatar, photo }) {
      this.name = name.trim() || 'Artist'
      this.avatar = avatar || AVATARS[0]
      this.photo = photo || null
      this.isSetupComplete = true
      this.lastActiveDate = todayKey()
      this.streak = 1
      this.persist()
    },
    updateProfile({ name, avatar, photo }) {
      if (name !== undefined) this.name = name
      if (avatar !== undefined) this.avatar = avatar
      if (photo !== undefined) this.photo = photo
      this.persist()
    },
    touchStreak() {
      const today = todayKey()
      if (this.lastActiveDate === today) return
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      this.streak = this.lastActiveDate === yesterday ? this.streak + 1 : 1
      this.lastActiveDate = today
      this.persist()
    },
    // Returns a summary of rewards earned, used by the completion modal.
    completeDrawing(drawing) {
      this.touchStreak()
      const alreadyDone = this.completedDrawings.includes(drawing.id)
      const earnedXp = XP_PER_DRAWING[drawing.difficulty] || 15
      const earnedStars = STARS_PER_DRAWING[drawing.difficulty] || 1
      const levelBefore = this.level

      if (!alreadyDone) {
        this.completedDrawings.push(drawing.id)
        this.xp += earnedXp
        this.stars += earnedStars
      }

      const newlyUnlockedBadges = []
      MILESTONES.forEach((m) => {
        if (this.completedDrawings.length >= m.threshold && !this.unlockedBadges.includes(m.id)) {
          this.unlockedBadges.push(m.id)
          newlyUnlockedBadges.push(m)
          if (m.threshold === TOTAL_DRAWINGS || m.threshold >= 100) {
            this.unlockedCertificates.push(m.id)
          }
        }
      })

      this.persist()
      return {
        alreadyDone,
        earnedXp,
        earnedStars,
        leveledUp: this.level > levelBefore,
        newLevel: this.level,
        newlyUnlockedBadges
      }
    },
    resetProgress() {
      const fresh = defaultState()
      fresh.isSetupComplete = this.isSetupComplete
      fresh.name = this.name
      fresh.avatar = this.avatar
      fresh.photo = this.photo
      Object.assign(this, fresh)
      this.persist()
    }
  }
})
