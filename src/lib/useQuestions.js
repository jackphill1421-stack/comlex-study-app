import { useEffect, useState } from 'react'
import { loadBlocks, questionsOf } from '../data/load.js'
import { useStore } from './store.js'
import { todayStr } from './dates.js'

// Loads every finished block and returns the full question bank.
let bankPromise = null
function getBank() {
  if (!bankPromise) {
    bankPromise = loadBlocks().then((blocks) => ({ blocks, questions: blocks.flatMap(questionsOf) }))
  }
  return bankPromise
}

export function useBank() {
  const [bank, setBank] = useState(null)
  useEffect(() => {
    let alive = true
    getBank().then((b) => alive && setBank(b))
    return () => {
      alive = false
    }
  }, [])
  return bank
}

// Count of review cards due today (only cards you've answered before are scheduled).
export function useDueCount() {
  const srs = useStore((s) => s.srs)
  const hideOmm = useStore((s) => s.settings.hideOmm)
  const bank = useBank()
  if (!bank) return 0
  const t = todayStr()
  return bank.questions.filter((q) => srs[q.qid] && srs[q.qid].due <= t && !(hideOmm && q.omm)).length
}
