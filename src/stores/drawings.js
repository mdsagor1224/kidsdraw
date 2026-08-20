import { defineStore } from 'pinia'
import { DRAWING_CATALOG, TOTAL_DRAWINGS } from '../data/generateDrawings'
import { CATEGORY_DEFINITIONS } from '../data/categoryDefinitions'
import { loadState, saveState } from '../utils/storage'
import { useProfileStore } from './profile'

export const useDrawingsStore = defineStore('drawings', {
  state: () => ({
    catalog: DRAWING_CATALOG,
    categories: CATEGORY_DEFINITIONS,
    total: TOTAL_DRAWINGS,
    savedCanvases: loadState('savedCanvases', {}) // { [drawingId]: dataUrl }
  }),
  getters: {
    byCategory: (state) => (slug) => state.catalog.filter((d) => d.category === slug),
    categoryProgress: (state) => (slug) => {
      const profile = useProfileStore()
      const items = state.catalog.filter((d) => d.category === slug)
      const done = items.filter((d) => profile.completedDrawings.includes(d.id)).length
      return { done, total: items.length }
    }
  },
  actions: {
    isUnlocked(drawing) {
      const profile = useProfileStore()
      return profile.level >= drawing.requiredLevel || profile.completedDrawings.includes(drawing.id)
    },
    isCompleted(id) {
      const profile = useProfileStore()
      return profile.completedDrawings.includes(id)
    },
    search(query, { category = null, difficulty = null, status = 'all' } = {}) {
      const profile = useProfileStore()
      const q = query.trim().toLowerCase()
      return this.catalog.filter((d) => {
        if (q && !d.name.toLowerCase().includes(q)) return false
        if (category && d.category !== category) return false
        if (difficulty && d.difficulty !== difficulty) return false
        const unlocked = this.isUnlocked(d)
        const completed = profile.completedDrawings.includes(d.id)
        if (status === 'completed' && !completed) return false
        if (status === 'incomplete' && (completed || !unlocked)) return false
        if (status === 'locked' && unlocked) return false
        return true
      })
    },
    saveCanvas(drawingId, dataUrl) {
      this.savedCanvases[drawingId] = dataUrl
      saveState('savedCanvases', this.savedCanvases)
    },
    getSavedCanvas(drawingId) {
      return this.savedCanvases[drawingId] || null
    },
    nextRecommended(currentId) {
      const idx = this.catalog.findIndex((d) => d.id === currentId)
      for (let i = idx + 1; i < this.catalog.length; i++) {
        if (this.isUnlocked(this.catalog[i])) return this.catalog[i]
      }
      return this.catalog.find((d) => this.isUnlocked(d) && !this.isCompleted(d.id)) || null
    }
  }
})
