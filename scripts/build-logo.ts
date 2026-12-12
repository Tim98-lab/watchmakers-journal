/**
 * Génère public/icons/logo.svg à partir de la géométrie de l'emblème.
 * Usage : npm run generate-icons  (enchaîne ce script puis le générateur d'icônes PWA)
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  EMBLEM_CENTER as c,
  EMBLEM_VIEWBOX,
  emblem,
  emblemColors as col,
} from '../src/components/emblem/emblemGeometry.ts'

const screws = emblem.screws
  .map(
    (p) =>
      `<circle cx="${p.x}" cy="${p.y}" r="${emblem.screwRadius}" fill="${col.brass}" stroke="${col.brassShadow}" stroke-width="0.8"/>`,
  )
  .join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${EMBLEM_VIEWBOX}" width="512" height="512">
<rect width="200" height="200" fill="${col.background}"/>
<g transform="translate(100 100) scale(0.86) translate(-100 -100)">
${screws}
<circle cx="${c}" cy="${c}" r="${emblem.rimRadius}" fill="none" stroke="${col.brass}" stroke-width="${emblem.rimWidth}"/>
<circle cx="${c}" cy="${c}" r="${emblem.innerRimRadius}" fill="none" stroke="${col.brassShadow}" stroke-width="1"/>
<line x1="${c - emblem.armHalfLength}" y1="${c}" x2="${c + emblem.armHalfLength}" y2="${c}" stroke="${col.brass}" stroke-width="${emblem.armWidth}" stroke-linecap="round"/>
<circle cx="${c}" cy="${c}" r="${emblem.hubRadius}" fill="${col.brass}"/>
<path d="${emblem.hairspring}" fill="none" stroke="${col.steel}" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="${c}" cy="${c}" r="3" fill="${col.background}" stroke="${col.steel}"/>
</g>
</svg>
`

const out = fileURLToPath(new URL('../public/icons/logo.svg', import.meta.url))
writeFileSync(out, svg, 'utf8')
console.log(`Logo écrit : ${out}`)
