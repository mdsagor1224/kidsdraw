export const MILESTONES = [
  { id: 'first', threshold: 1, title: 'First Masterpiece', icon: '🎨', description: 'Completed your very first drawing!' },
  { id: 'ten', threshold: 10, title: 'Budding Artist', icon: '🖍️', description: 'Completed 10 drawings!' },
  { id: 'fifty', threshold: 50, title: 'Color Explorer', icon: '🌈', description: 'Completed 50 drawings!' },
  { id: 'hundred', threshold: 100, title: 'Creative Star', icon: '⭐', description: 'Completed 100 drawings!' },
  { id: 'twoFifty', threshold: 250, title: 'Master Painter', icon: '🏅', description: 'Completed 250 drawings!' },
  { id: 'fiveHundred', threshold: 500, title: 'Grand Champion Artist', icon: '🏆', description: 'Completed all 500 drawings!' }
]

// XP required to reach each level; level = index + 1
export function levelForXp(xp) {
  let level = 1
  let remaining = xp
  let need = 100
  while (remaining >= need) {
    remaining -= need
    level += 1
    need = Math.round(need * 1.18)
  }
  return { level, xpIntoLevel: remaining, xpForNextLevel: need }
}

export const XP_PER_DRAWING = { easy: 15, medium: 25, hard: 40 }
export const STARS_PER_DRAWING = { easy: 1, medium: 2, hard: 3 }
