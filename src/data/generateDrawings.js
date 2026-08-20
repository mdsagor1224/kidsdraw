import { CATEGORY_DEFINITIONS } from './categoryDefinitions'
import { generateSvgTemplate } from '../utils/svgTemplates'
import { hashString } from '../utils/seededRandom'

function difficultyFor(indexInCategory, total) {
  const ratio = indexInCategory / total
  if (ratio < 0.4) return 'easy'
  if (ratio < 0.75) return 'medium'
  return 'hard'
}

function buildCatalog() {
  const catalog = []
  let globalIndex = 0

  CATEGORY_DEFINITIONS.forEach((category) => {
    category.items.forEach((name, i) => {
      const id = `${category.slug}-${i + 1}`
      const seed = hashString(id)
      const difficulty = difficultyFor(i, category.items.length)
      // Unlock in waves of 40 so kids always have a "next" goal instead of
      // everything being open on day one. First wave is free.
      const requiredLevel = 1 + Math.floor(globalIndex / 40)

      catalog.push({
        id,
        name,
        category: category.slug,
        categoryName: category.name,
        categoryIcon: category.icon,
        categoryColor: category.color,
        difficulty,
        requiredLevel,
        svg: generateSvgTemplate(category.shape, name, seed),
        soundText: name
      })
      globalIndex += 1
    })
  })

  return catalog
}

export const DRAWING_CATALOG = buildCatalog()

export function getDrawingById(id) {
  return DRAWING_CATALOG.find((d) => d.id === id)
}

export const TOTAL_DRAWINGS = DRAWING_CATALOG.length
