import { mulberry32, hashString, rangeFor } from './seededRandom'

const STROKE = '#3A3A3A'
const SW = 7

function svgWrap(inner, extra = '') {
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" ${extra}>
    <g fill="none" stroke="${STROKE}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round">
      ${inner}
    </g>
  </svg>`
}

function animalTemplate(seed) {
  const r = mulberry32(seed)
  const earStyle = r() > 0.5 ? 'round' : 'pointy'
  const earL = earStyle === 'round'
    ? `<circle cx="140" cy="120" r="34"/>`
    : `<path d="M120 130 L100 60 L165 110 Z"/>`
  const earR = earStyle === 'round'
    ? `<circle cx="260" cy="120" r="34"/>`
    : `<path d="M280 130 L300 60 L235 110 Z"/>`
  const muzzle = r() > 0.5
    ? `<ellipse cx="200" cy="245" rx="38" ry="26"/>`
    : `<circle cx="200" cy="245" r="26"/>`
  const tailCurve = rangeFor(r, 20, 50)
  return svgWrap(`
    ${earL}${earR}
    <circle cx="200" cy="210" r="110"/>
    ${muzzle}
    <circle cx="170" cy="195" r="9" fill="${STROKE}"/>
    <circle cx="230" cy="195" r="9" fill="${STROKE}"/>
    <path d="M188 240 Q200 252 212 240"/>
    <path d="M90 320 Q${90 - tailCurve} 260 60 240"/>
    <ellipse cx="150" cy="330" rx="18" ry="26"/>
    <ellipse cx="250" cy="330" rx="18" ry="26"/>
  `)
}

function birdTemplate(seed) {
  const r = mulberry32(seed)
  const crest = r() > 0.6 ? `<path d="M195 90 Q205 50 225 85"/>` : ''
  const tailLong = r() > 0.5
  const tail = tailLong
    ? `<path d="M290 250 Q360 240 350 190 Q330 240 285 235"/>`
    : `<path d="M280 260 L330 275 L275 290 Z"/>`
  return svgWrap(`
    ${crest}
    <ellipse cx="190" cy="220" rx="95" ry="80"/>
    <circle cx="230" cy="150" r="55"/>
    <path d="M280 150 L330 165 L280 178 Z"/>
    <circle cx="248" cy="140" r="7" fill="${STROKE}"/>
    ${tail}
    <path d="M150 270 L140 320" />
    <path d="M190 270 L185 320" />
    <path d="M120 320 L160 320 M165 320 L205 320"/>
  `)
}

function seaTemplate(seed) {
  const r = mulberry32(seed)
  const round = r() > 0.55
  if (round) {
    const legs = Array.from({ length: 5 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2
      const x2 = 200 + Math.cos(angle) * 150
      const y2 = 210 + Math.sin(angle) * 150
      return `<path d="M200 210 Q${200 + Math.cos(angle) * 90} ${210 + Math.sin(angle) * 90} ${x2} ${y2}"/>`
    }).join('')
    return svgWrap(`${legs}<circle cx="200" cy="210" r="40"/>`)
  }
  return svgWrap(`
    <path d="M80 210 Q120 130 230 140 Q320 145 340 210 Q320 275 230 280 Q120 290 80 210 Z"/>
    <path d="M80 210 L30 180 L30 240 Z"/>
    <circle cx="250" cy="185" r="8" fill="${STROKE}"/>
    <path d="M180 165 Q200 150 220 165"/>
    <path d="M180 260 Q200 250 220 260"/>
  `)
}

function flowerTemplate(seed) {
  const r = mulberry32(seed)
  const petals = Math.round(rangeFor(r, 5, 8))
  const petalShapes = Array.from({ length: petals }).map((_, i) => {
    const angle = (Math.PI * 2 * i) / petals
    const cx = 200 + Math.cos(angle) * 78
    const cy = 170 + Math.sin(angle) * 78
    return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="46" ry="30" transform="rotate(${(angle * 180) / Math.PI} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`
  }).join('')
  return svgWrap(`
    ${petalShapes}
    <circle cx="200" cy="170" r="34"/>
    <path d="M200 240 L200 340"/>
    <path d="M200 290 Q160 290 150 260"/>
    <path d="M200 310 Q240 310 250 285"/>
  `)
}

function fruitTemplate(seed) {
  const r = mulberry32(seed)
  const elongated = r() > 0.5
  const body = elongated
    ? `<ellipse cx="200" cy="230" rx="80" ry="105"/>`
    : `<circle cx="200" cy="220" r="100"/>`
  const leaf = `<path d="M205 115 Q235 90 260 110 Q235 125 205 115 Z"/>`
  return svgWrap(`
    ${body}
    <path d="M200 120 Q195 100 205 80"/>
    ${leaf}
    <path d="M155 195 Q175 180 195 195" opacity="0.6"/>
  `)
}

function vehicleTemplate(seed) {
  const r = mulberry32(seed)
  const windows = r() > 0.5 ? 2 : 1
  const winShapes = windows === 2
    ? `<rect x="140" y="150" width="55" height="45" rx="10"/><rect x="210" y="150" width="55" height="45" rx="10"/>`
    : `<rect x="150" y="150" width="120" height="45" rx="12"/>`
  return svgWrap(`
    <path d="M60 250 Q60 180 130 175 L160 130 L280 130 L320 175 Q360 180 360 250 L340 250 Q340 220 310 220 Q280 220 280 250 L140 250 Q140 220 110 220 Q80 220 80 250 Z"/>
    ${winShapes}
    <circle cx="130" cy="270" r="35"/>
    <circle cx="290" cy="270" r="35"/>
    <circle cx="130" cy="270" r="12" fill="${STROKE}"/>
    <circle cx="290" cy="270" r="12" fill="${STROKE}"/>
  `)
}

function letterTemplate(char) {
  const safe = char.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <text x="200" y="270" font-family="'Baloo 2', sans-serif" font-size="260" font-weight="700"
      text-anchor="middle" fill="none" stroke="${STROKE}" stroke-width="6">${safe}</text>
  </svg>`
}

const SPECIFIC_OBJECT_SHAPES = {
  circle: () => svgWrap(`<circle cx="200" cy="200" r="130"/>`),
  square: () => svgWrap(`<rect x="80" y="80" width="240" height="240" rx="18"/>`),
  triangle: () => svgWrap(`<path d="M200 60 L340 320 L60 320 Z"/>`),
  rectangle: () => svgWrap(`<rect x="55" y="110" width="290" height="180" rx="18"/>`),
  star: () => svgWrap(starPath()),
  heart: () => svgWrap(`<path d="M200 320 C 60 220 60 120 150 100 C 190 92 200 130 200 130 C 200 130 210 92 250 100 C 340 120 340 220 200 320 Z"/>`),
  diamond: () => svgWrap(`<path d="M200 60 L320 200 L200 340 L80 200 Z"/>`),
  oval: () => svgWrap(`<ellipse cx="200" cy="200" rx="150" ry="100"/>`),
  pentagon: () => svgWrap(polyPath(5)),
  hexagon: () => svgWrap(polyPath(6))
}

function starPath() {
  const points = []
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const rad = i % 2 === 0 ? 140 : 60
    points.push(`${(200 + Math.cos(angle) * rad).toFixed(1)},${(200 + Math.sin(angle) * rad).toFixed(1)}`)
  }
  return `<polygon points="${points.join(' ')}"/>`
}

function polyPath(sides) {
  const points = []
  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2
    points.push(`${(200 + Math.cos(angle) * 140).toFixed(1)},${(200 + Math.sin(angle) * 140).toFixed(1)}`)
  }
  return `<polygon points="${points.join(' ')}"/>`
}

function objectTemplate(seed, name) {
  const key = name.toLowerCase()
  if (SPECIFIC_OBJECT_SHAPES[key]) return SPECIFIC_OBJECT_SHAPES[key]()
  const r = mulberry32(seed)
  // generic "fun object" silhouette: rounded blob + accent circle + sparkle,
  // consistent style used for the many novelty items in this category.
  const wobble = rangeFor(r, 10, 30)
  return svgWrap(`
    <path d="M200 70 Q${300 + wobble} 100 310 200 Q${300 + wobble} 300 200 330 Q${100 - wobble} 300 90 200 Q${100 - wobble} 100 200 70 Z"/>
    <circle cx="200" cy="200" r="46"/>
    <path d="M200 154 L200 130 M246 200 L270 200 M200 246 L200 270 M154 200 L130 200"/>
  `)
}

const TEMPLATE_BY_SHAPE = {
  animal: animalTemplate,
  bird: birdTemplate,
  sea: seaTemplate,
  flower: flowerTemplate,
  fruit: fruitTemplate,
  vehicle: vehicleTemplate
}

export function generateSvgTemplate(shape, name, seed) {
  if (shape === 'letter') return letterTemplate(name)
  if (shape === 'object') return objectTemplate(seed, name)
  const fn = TEMPLATE_BY_SHAPE[shape] || objectTemplate
  return fn(seed, name)
}
