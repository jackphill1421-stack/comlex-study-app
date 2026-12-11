import { useSyncExternalStore } from 'react'
import { todayStr } from './dates.js'
import { schedule } from './srs.js'

// All progress lives in one localStorage key. Export/Import in Analytics backs it up.
const KEY = 'csa:v1'

const empty = () => ({
  version: 1,
  answers: {}, // qid -> { attempts, correct, lastCorrect, lastAt }
  srs: {}, // qid -> { ef, reps, interval, due, last }
  flags: {}, // qid -> true
  reports: [], // { id, target, label, note, at }
  studyDays: [], // ['YYYY-MM-DD']
  blocksOpened: {}, // blockId -> 'YYYY-MM-DD'
  settings: { dark: undefined, hideOmm: false, timed: false },
})

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const parsed = JSON.parse(raw)
    const base = empty()
    return { ...base, ...parsed, settings: { ...base.settings, ...(parsed.settings || {}) } }
  } catch {
    return empty()
  }
}

let state = load()
const listeners = new Set()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage full or blocked; the in-memory state still works for this visit
  }
}

export function getState() {
  return state
}

export function setState(updater) {
  state = typeof updater === 'function' ? updater(state) : updater
  persist()
  listeners.forEach((l) => l())
}

function subscribe(l) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useStore(selector = (s) => s) {
  return useSyncExternalStore(subscribe, () => selector(state))
}

// ---------- actions ----------

function markStudyDay(s) {
  const t = todayStr()
  return s.studyDays.includes(t) ? s.studyDays : [...s.studyDays, t]
}

export function recordAnswer(qid, correct) {
  const t = todayStr()
  setState((s) => {
    const prev = s.answers[qid] || { attempts: 0, correct: 0 }
    return {
      ...s,
      answers: {
        ...s.answers,
        [qid]: {
          attempts: prev.attempts + 1,
          correct: prev.correct + (correct ? 1 : 0),
          lastCorrect: correct,
          lastAt: t,
        },
      },
      srs: { ...s.srs, [qid]: schedule(s.srs[qid], correct, t) },
      studyDays: markStudyDay(s),
    }
  })
}

export function toggleFlag(qid) {
  setState((s) => {
    const flags = { ...s.flags }
    if (flags[qid]) delete flags[qid]
    else flags[qid] = true
    return { ...s, flags }
  })
}

export function addReport(target, label, note) {
  setState((s) => ({
    ...s,
    reports: [...s.reports, { id: `${Date.now()}`, target, label, note, at: new Date().toISOString() }],
  }))
}

export function removeReport(id) {
  setState((s) => ({ ...s, reports: s.reports.filter((r) => r.id !== id) }))
}

export function markBlockOpened(blockId) {
  const t = todayStr()
  if (state.blocksOpened[blockId] === t) return
  setState((s) => ({ ...s, blocksOpened: { ...s.blocksOpened, [blockId]: t }, studyDays: markStudyDay(s) }))
}

export function setSetting(key, value) {
  setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } }))
  if (key === 'dark') document.documentElement.classList.toggle('dark', !!value)
}

export function exportBackup() {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)
}

export function importBackup(text) {
  const parsed = JSON.parse(text)
  if (!parsed || typeof parsed !== 'object' || !parsed.answers || !parsed.srs) {
    throw new Error('This file is not a study app backup.')
  }
  const base = empty()
  const { exportedAt, ...rest } = parsed
  setState({ ...base, ...rest, settings: { ...base.settings, ...(parsed.settings || {}) } })
  const dark = getState().settings.dark
  document.documentElement.classList.toggle(
    'dark',
    typeof dark === 'boolean' ? dark : window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
}

// ---------- derived ----------

export function streak(studyDays) {
  const set = new Set(studyDays)
  let n = 0
  const d = new Date()
  // A streak survives until the end of today even if you haven't studied yet today.
  if (!set.has(todayStr(d))) d.setDate(d.getDate() - 1)
  while (set.has(todayStr(d))) {
    n += 1
    d.setDate(d.getDate() - 1)
  }
  return n
}

export function masteryOf(qids, answers) {
  if (!qids.length) return 0
  const right = qids.filter((id) => answers[id]?.lastCorrect).length
  return Math.round((right / qids.length) * 100)
}

export function masteryTier(pct) {
  if (pct >= 90) return { label: 'Gold', cls: 'bg-amber-400 text-amber-950' }
  if (pct >= 70) return { label: 'Silver', cls: 'bg-slate-300 text-slate-900' }
  if (pct >= 40) return { label: 'Bronze', cls: 'bg-orange-300 text-orange-950' }
  return null
}
