// Loads every finished block through the manifest and writes them as one JSON file.
// Used by tools/validate.py.
//   node tools/dump_blocks.mjs <out.json>
import { writeFileSync } from 'node:fs'
import { COURSES, SYSTEMS, BLOCKS } from '../src/data/manifest.js'
import { inventory } from '../src/data/inventory.js'

const out = process.argv[2] || 'blocks.json'
const blocks = []
const errors = []
for (const meta of BLOCKS) {
  try {
    const mod = await meta.load()
    const { load, ...rest } = meta
    blocks.push({ meta: rest, data: mod.default ?? null, loader: load.toString() })
  } catch (e) {
    errors.push({ id: meta.id, error: String(e && e.stack ? e.stack : e) })
  }
}
writeFileSync(out, JSON.stringify({ courses: COURSES, systems: SYSTEMS, inventory, blocks, errors }))
console.log(`dumped ${blocks.length} blocks, ${errors.length} load errors -> ${out}`)
