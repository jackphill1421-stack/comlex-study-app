import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COURSES, SYSTEMS, BLOCKS, courseById } from '../data/manifest.js'
import { useStore, setSetting } from '../lib/store.js'
import { useBank } from '../lib/useQuestions.js'
import { quizState } from '../lib/startQuiz.js'
import { todayStr } from '../lib/dates.js'
import { shuffle } from '../data/load.js'
import { Card, Chip, Spinner } from '../components/Bits.jsx'

const COUNTS = [10, 25, 40, 80, 120]
const POOLS = [
  { id: 'all', label: 'All questions' },
  { id: 'clinical', label: 'Clinical vignettes only' },
  { id: 'weak', label: 'Missed / weak' },
  { id: 'due', label: 'Due for review' },
]

function Toggle({ on, onChange, label, sub }) {
  return (
    <button onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-3 py-1 text-left">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {sub && <span className="block text-xs text-slate-500">{sub}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-teal-600' : 'bg-slate-300 dark:bg-slate-700'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
      </span>
    </button>
  )
}

export default function QuizHub() {
  const bank = useBank()
  const navigate = useNavigate()
  const settings = useStore((s) => s.settings)
  const srs = useStore((s) => s.srs)
  const answers = useStore((s) => s.answers)
  const flags = useStore((s) => s.flags)

  const [blockPick, setBlockPick] = useState(BLOCKS[0]?.id || '')
  const [selCourses, setSelCourses] = useState([])
  const [selSystems, setSelSystems] = useState([])
  const [selBlocks, setSelBlocks] = useState([])
  const [showBlocks, setShowBlocks] = useState(false)
  const [count, setCount] = useState(25)
  const [pool, setPool] = useState('all')

  const today = todayStr()
  const visible = useMemo(
    () => (bank ? bank.questions.filter((q) => !(settings.hideOmm && q.omm)) : []),
    [bank, settings.hideOmm],
  )
  const due = visible.filter((q) => srs[q.qid] && srs[q.qid].due <= today)
  const flagged = visible.filter((q) => flags[q.qid])
  const isWeak = (q) => {
    const a = answers[q.qid]
    return a && (a.lastCorrect === false || a.correct / a.attempts < 0.6)
  }

  const go = (title, list, opts) => navigate('/quiz/run', { state: quizState(title, list, opts) })

  if (!bank) return <Spinner label="Loading question bank…" />

  // Mode 3 pool
  // Picked lectures win. Otherwise courses and systems narrow each other:
  // Anatomy + Cardiovascular = the cardiovascular lectures within Anatomy.
  const examBlocks = new Set(
    selBlocks.length
      ? selBlocks
      : BLOCKS.filter(
          (b) =>
            (!selCourses.length || selCourses.includes(b.course)) &&
            (!selSystems.length || b.systems.some((s) => selSystems.includes(s))),
        ).map((b) => b.id),
  )
  let examPool = visible.filter((q) => examBlocks.has(q.blockId))
  if (pool === 'clinical') examPool = examPool.filter((q) => q.kind === 'clinical')
  if (pool === 'weak') examPool = examPool.filter(isWeak)
  if (pool === 'due') examPool = examPool.filter((q) => srs[q.qid] && srs[q.qid].due <= today)

  const toggle = (setter, v) => setter((arr) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]))
  const blockQs = (id, kind) => visible.filter((q) => q.blockId === id && q.kind === kind)
  const usedSystems = SYSTEMS.filter((s) => BLOCKS.some((b) => b.systems.includes(s)))
  const usedCourses = COURSES.filter((c) => BLOCKS.some((b) => b.course === c.id))

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Quiz Hub</h1>

      <Card className="space-y-2">
        <Toggle
          on={settings.timed}
          onChange={(v) => setSetting('timed', v)}
          label={settings.timed ? 'Timed COMLEX mode' : 'Tutor mode'}
          sub={settings.timed ? '90 s per question, pooled; explanations at the end' : 'Explanation right after each answer'}
        />
        <Toggle
          on={settings.hideOmm}
          onChange={(v) => setSetting('hideOmm', v)}
          label="Hide OMM questions"
          sub="Step 1-style practice: leaves out OPP/OMM-dependent questions"
        />
      </Card>

      {/* Spaced repetition */}
      <Card className="border-teal-300 dark:border-teal-800">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Due today</h2>
            <p className="text-sm text-slate-500">
              {due.length ? `${due.length} question${due.length === 1 ? '' : 's'} scheduled for review` : 'Nothing due. Answer questions to build your review queue.'}
            </p>
          </div>
          <button
            disabled={!due.length}
            onClick={() => go('Spaced review', due)}
            className="shrink-0 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Review
          </button>
        </div>
        {flagged.length > 0 && (
          <button onClick={() => go('Flagged questions', flagged)} className="mt-3 text-sm font-medium text-amber-600">
            Review {flagged.length} flagged question{flagged.length === 1 ? '' : 's'} →
          </button>
        )}
      </Card>

      {/* Modes 1 & 2 */}
      <Card className="space-y-3">
        <div>
          <h2 className="font-semibold">Block quizzes</h2>
          <p className="text-sm text-slate-500">Mode 1 recall · Mode 2 clinical vignettes, one lecture at a time.</p>
        </div>
        <select
          value={blockPick}
          onChange={(e) => setBlockPick(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          {COURSES.map((c) => {
            const bs = BLOCKS.filter((b) => b.course === c.id)
            if (!bs.length) return null
            return (
              <optgroup key={c.id} label={c.title}>
                {bs.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </optgroup>
            )
          })}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => go(`${blockById(blockPick)} · Foundation`, blockQs(blockPick, 'foundation'))}
            className="rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white"
          >
            Foundation ({blockQs(blockPick, 'foundation').length})
          </button>
          <button
            onClick={() => go(`${blockById(blockPick)} · Clinical`, blockQs(blockPick, 'clinical'))}
            className="rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white dark:bg-slate-700"
          >
            Clinical ({blockQs(blockPick, 'clinical').length})
          </button>
        </div>
      </Card>

      {/* Mode 3 */}
      <Card className="space-y-4">
        <div>
          <h2 className="font-semibold">Practice exam builder</h2>
          <p className="text-sm text-slate-500">
            Nothing selected = everything. Courses and systems combine (Anatomy + Cardiovascular = cardiovascular anatomy).
            Picking individual lectures overrides both.
          </p>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Courses</p>
          <div className="flex flex-wrap gap-1.5">
            {usedCourses.map((c) => (
              <Chip key={c.id} active={selCourses.includes(c.id)} onClick={() => toggle(setSelCourses, c.id)}>
                {c.title}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Organ systems</p>
          <div className="flex flex-wrap gap-1.5">
            {usedSystems.map((s) => (
              <Chip key={s} active={selSystems.includes(s)} onClick={() => toggle(setSelSystems, s)}>
                {s}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <button onClick={() => setShowBlocks((v) => !v)} className="text-xs font-semibold uppercase tracking-wide text-teal-600">
            {showBlocks ? 'Hide' : 'Pick'} individual lectures {selBlocks.length ? `(${selBlocks.length})` : ''}
          </button>
          {showBlocks && (
            <div className="mt-2 max-h-64 space-y-1 overflow-y-auto rounded-xl border border-slate-200 p-2 dark:border-slate-700">
              {BLOCKS.map((b) => (
                <label key={b.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm">
                  <input type="checkbox" checked={selBlocks.includes(b.id)} onChange={() => toggle(setSelBlocks, b.id)} className="h-4 w-4 accent-teal-600" />
                  <span>{b.title}</span>
                  <span className="ml-auto text-xs text-slate-400">{courseById[b.course].title}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Question pool</p>
          <div className="flex flex-wrap gap-1.5">
            {POOLS.map((p) => (
              <Chip key={p.id} active={pool === p.id} onClick={() => setPool(p.id)}>
                {p.label}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Number of questions</p>
          <div className="flex flex-wrap gap-1.5">
            {COUNTS.map((n) => (
              <Chip key={n} active={count === n} onClick={() => setCount(n)}>
                {n}
              </Chip>
            ))}
          </div>
        </div>
        <button
          disabled={!examPool.length}
          onClick={() => go(`Practice exam · ${Math.min(count, examPool.length)} Q`, shuffle(examPool).slice(0, count), { shuffleQs: false })}
          className="w-full rounded-xl bg-teal-600 py-3 font-semibold text-white disabled:opacity-40"
        >
          Start exam ({Math.min(count, examPool.length)} of {examPool.length} available)
        </button>
        {settings.timed && (
          <p className="text-center text-xs text-slate-500">
            Time limit: {Math.round((Math.min(count, examPool.length) * 90) / 60)} min (90 s × questions, like a COMLEX section)
          </p>
        )}
      </Card>
    </div>
  )
}

function blockById(id) {
  return BLOCKS.find((b) => b.id === id)?.title || ''
}
