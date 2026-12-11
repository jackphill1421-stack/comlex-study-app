import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { recordAnswer, toggleFlag, useStore } from '../lib/store.js'
import { quizState } from '../lib/startQuiz.js'
import QuestionView, { LETTERS } from '../components/QuestionView.jsx'
import { Card } from '../components/Bits.jsx'
import { ClockIcon, FlagIcon, GridIcon, PenIcon, XIcon } from '../components/Icons.jsx'
import { plain } from '../lib/text.jsx'

const SECONDS_PER_Q = 90

export default function QuizRun() {
  const { state } = useLocation()
  if (!state?.questions?.length) {
    return (
      <div className="space-y-3 pt-10 text-center">
        <p>No questions in this session{state?.questions ? ' (Hide OMM may have filtered them all out)' : ''}.</p>
        <Link to="/quiz" className="text-teal-600 underline">
          Back to Quiz Hub
        </Link>
      </div>
    )
  }
  // key forces a fresh session when "Retry missed" navigates to the same route
  return <Session key={state.startedAt} config={state} />
}

function fmt(sec) {
  const s = Math.max(0, sec)
  const m = Math.floor(s / 60)
  return `${m}:${String(s % 60).padStart(2, '0')}`
}

function Session({ config }) {
  const { questions, timed, title } = config
  const navigate = useNavigate()
  const flags = useStore((s) => s.flags)

  const [idx, setIdx] = useState(0)
  const [picks, setPicks] = useState({})
  const [revealed, setRevealed] = useState({})
  const [struck, setStruck] = useState({})
  const [hl, setHl] = useState({})
  const [hlMode, setHlMode] = useState(false)
  const [phase, setPhase] = useState('question') // question | review | results
  const [confirmQuit, setConfirmQuit] = useState(false)
  // The clock runs on wall time, so it keeps counting while the phone is locked or the app
  // is in the background (an interval alone pauses there and would give free time).
  const t0 = useRef(Date.now())
  const [now, setNow] = useState(() => Date.now())
  const [frozenAt, setFrozenAt] = useState(null)
  const elapsed = Math.floor(((frozenAt ?? now) - t0.current) / 1000)
  const left = questions.length * SECONDS_PER_Q - elapsed
  const recorded = useRef(new Set())

  const q = questions[idx]
  const last = idx === questions.length - 1

  useEffect(() => {
    if (phase === 'results') return
    const tick = () => setNow(Date.now())
    const t = setInterval(tick, 500)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [phase])

  useEffect(() => {
    if (timed && left <= 0 && phase !== 'results') finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left <= 0])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [idx, phase])

  function record(question, pick) {
    if (recorded.current.has(question.qid)) return
    recorded.current.add(question.qid)
    recordAnswer(question.qid, pick === question.answer)
  }

  function submitTutor() {
    if (picks[q.qid] == null) return
    record(q, picks[q.qid])
    setRevealed((r) => ({ ...r, [q.qid]: true }))
  }

  function finish() {
    if (timed) questions.forEach((x) => record(x, picks[x.qid]))
    setFrozenAt(Date.now())
    setPhase('results')
  }

  const toggleIn = (setter, key, i) =>
    setter((m) => {
      const cur = m[key] || []
      return { ...m, [key]: cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i] }
    })

  if (phase === 'results') {
    const used = timed ? Math.min(elapsed, questions.length * SECONDS_PER_Q) : elapsed
    return <Results questions={timed ? questions : questions.filter((x) => revealed[x.qid])} picks={picks} timed={timed} elapsed={used} title={title} navigate={navigate} />
  }

  const answeredCount = questions.filter((x) => picks[x.qid] != null).length

  return (
    <div>
      {/* top bar */}
      <div className="pt-safe sticky top-0 z-20 -mx-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex h-12 items-center justify-between gap-2">
          <button onClick={() => setConfirmQuit(true)} className="p-1.5 text-slate-500" aria-label="Quit">
            <XIcon />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-xs text-slate-500">{title}</p>
            <p className="text-sm font-semibold">
              {phase === 'review' ? 'Review' : `${idx + 1} / ${questions.length}`}
            </p>
          </div>
          <span
            className={`flex items-center gap-1 text-sm tabular-nums ${timed && left < 60 ? 'font-bold text-rose-600' : 'text-slate-500'}`}
          >
            <ClockIcon width={16} height={16} />
            {timed ? fmt(left) : fmt(elapsed)}
          </span>
        </div>
        {phase === 'question' && (
          <div className="flex items-center justify-end gap-1 pb-2">
            <button
              onClick={() => setHlMode((m) => !m)}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs ${hlMode ? 'bg-yellow-200 text-yellow-900' : 'text-slate-500'}`}
            >
              <PenIcon width={14} height={14} /> Highlight
            </button>
            <button
              onClick={() => toggleFlag(q.qid)}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs ${flags[q.qid] ? 'text-amber-500' : 'text-slate-500'}`}
            >
              <FlagIcon filled={!!flags[q.qid]} width={14} height={14} /> {flags[q.qid] ? 'Flagged' : 'Flag'}
            </button>
            {timed && (
              <button onClick={() => setPhase('review')} className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-500">
                <GridIcon width={14} height={14} /> Review
              </button>
            )}
          </div>
        )}
      </div>

      {confirmQuit && (
        <Card className="mt-3 border-rose-300">
          <p className="text-sm">
            End this session? {timed ? 'Answers so far will be scored.' : 'Questions you already submitted are saved.'}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => {
                if (timed) finish()
                else navigate(-1)
              }}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white"
            >
              {timed ? 'End & score' : 'Leave'}
            </button>
            {!timed && (
              <button onClick={() => finish()} className="rounded-lg bg-slate-200 px-3 py-1.5 text-sm dark:bg-slate-700">
                See results
              </button>
            )}
            <button onClick={() => setConfirmQuit(false)} className="px-3 py-1.5 text-sm text-slate-500">
              Keep going
            </button>
          </div>
        </Card>
      )}

      {phase === 'review' ? (
        <div className="space-y-4 pt-4">
          <p className="text-sm text-slate-500">
            {answeredCount}/{questions.length} answered · tap a number to go back to it.
          </p>
          <div className="grid grid-cols-6 gap-2">
            {questions.map((x, i) => (
              <button
                key={x.qid}
                onClick={() => {
                  setIdx(i)
                  setPhase('question')
                }}
                className={`relative rounded-lg border py-2 text-sm font-semibold ${
                  picks[x.qid] != null
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50'
                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                {i + 1}
                {flags[x.qid] && <FlagIcon filled width={10} height={10} className="absolute right-1 top-1 text-amber-500" />}
              </button>
            ))}
          </div>
          <button onClick={finish} className="w-full rounded-xl bg-teal-600 py-3 font-semibold text-white">
            End block & see results
          </button>
          {answeredCount < questions.length && (
            <p className="text-center text-xs text-rose-600">Unanswered questions count as wrong.</p>
          )}
        </div>
      ) : (
        <div className="pt-4">
          <QuestionView
            q={q}
            number={idx + 1}
            pick={picks[q.qid]}
            onPick={(i) => setPicks((p) => ({ ...p, [q.qid]: i }))}
            revealed={!timed && revealed[q.qid]}
            struck={struck[q.qid]}
            onStrike={(i) => toggleIn(setStruck, q.qid, i)}
            highlights={hl[q.qid]}
            onHighlight={(i) => toggleIn(setHl, q.qid, i)}
            hlMode={hlMode}
          />

          <div className="mt-5 flex gap-2">
            {timed ? (
              <>
                <button
                  disabled={idx === 0}
                  onClick={() => setIdx((i) => i - 1)}
                  className="flex-1 rounded-xl border border-slate-300 py-3 font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  Previous
                </button>
                <button
                  onClick={() => (last ? setPhase('review') : setIdx((i) => i + 1))}
                  className="flex-1 rounded-xl bg-teal-600 py-3 font-semibold text-white"
                >
                  {last ? 'Review' : 'Next'}
                </button>
              </>
            ) : !revealed[q.qid] ? (
              <button
                disabled={picks[q.qid] == null}
                onClick={submitTutor}
                className="flex-1 rounded-xl bg-teal-600 py-3 font-semibold text-white disabled:opacity-40"
              >
                Submit answer
              </button>
            ) : (
              <button
                onClick={() => (last ? finish() : setIdx((i) => i + 1))}
                className="flex-1 rounded-xl bg-teal-600 py-3 font-semibold text-white"
              >
                {last ? 'See results' : 'Next question'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function Results({ questions, picks, timed, elapsed, title, navigate }) {
  const [open, setOpen] = useState(null)
  const attempted = questions
  const right = attempted.filter((q) => picks[q.qid] === q.answer)
  const missed = attempted.filter((q) => picks[q.qid] !== q.answer)
  const pct = attempted.length ? Math.round((right.length / attempted.length) * 100) : 0

  return (
    <div className="space-y-4 pt-6">
      <Card className="text-center">
        <p className="text-sm text-slate-500">{title}</p>
        <p className="mt-1 text-5xl font-bold">{pct}%</p>
        <p className="mt-1 text-sm text-slate-500">
          {right.length} of {attempted.length} correct · {fmt(elapsed)} total · {attempted.length ? Math.round(elapsed / attempted.length) : 0}s per
          question
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Missed questions come back in your review queue tomorrow; correct ones in 3 days, then at longer intervals.
        </p>
      </Card>

      <div className="flex gap-2">
        {missed.length > 0 && (
          <button
            onClick={() => navigate('/quiz/run', { replace: true, state: quizState(`${title} · missed`, missed, { timed }) })}
            className="flex-1 rounded-xl bg-rose-600 py-3 text-sm font-semibold text-white"
          >
            Retry missed ({missed.length})
          </button>
        )}
        <button onClick={() => navigate('/quiz')} className="flex-1 rounded-xl bg-slate-200 py-3 text-sm font-semibold dark:bg-slate-800">
          Quiz Hub
        </button>
      </div>

      <div className="space-y-2">
        {attempted.map((q, i) => {
          const ok = picks[q.qid] === q.answer
          return (
            <Card key={q.qid} className="p-0">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-start gap-3 p-3 text-left">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                    ok ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="line-clamp-2 text-sm">{plain(q.stem)}</span>
                <span className="ml-auto shrink-0 text-xs text-slate-500">
                  {picks[q.qid] == null ? '—' : LETTERS[picks[q.qid]]}→{LETTERS[q.answer]}
                </span>
              </button>
              {open === i && (
                <div className="border-t border-slate-100 p-3 dark:border-slate-800">
                  <QuestionView q={q} number={i + 1} pick={picks[q.qid]} revealed />
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
