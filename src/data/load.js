import { BLOCKS, blockById } from './manifest.js'

const cache = new Map()

export async function loadBlock(id) {
  if (cache.has(id)) return cache.get(id)
  const meta = blockById[id]
  if (!meta) throw new Error(`Unknown block ${id}`)
  const mod = await meta.load()
  const data = { ...meta, ...mod.default }
  cache.set(id, data)
  return data
}

export function loadBlocks(ids = BLOCKS.map((b) => b.id)) {
  return Promise.all(ids.map(loadBlock))
}

// Flatten a block's two quiz sets into self-describing question objects.
export function questionsOf(block) {
  const tag = (q, kind) => ({
    ...q,
    qid: `${block.id}:${q.id}`,
    kind,
    blockId: block.id,
    blockTitle: block.title,
    course: block.course,
    systems: block.systems,
  })
  return [
    ...(block.foundation || []).map((q) => tag(q, 'foundation')),
    ...(block.clinical || []).map((q) => tag(q, 'clinical')),
  ]
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
