import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COURSES, SYSTEMS, BLOCKS } from '../data/manifest.js'
import { useStore, streak, masteryOf, exportBackup, importBackup, removeReport, setSetting } from '../lib/store.js'
import { useBank } from '../lib/useQuestions.js'
import { quizState } from '../lib/startQuiz.js'
import { todayStr, addDays, formatShort } from '../lib/dates.js'
import { Card, ProgressBar, Spinner, downloadText } from '../components/Bits.jsx'

export default function Analytics() {
  const bank = useBank()
  const navigate = useNavigate()
  const s = useStore((st) => st)
  const fileRef = useRef(null)
  const [msg, setMsg] = useState('')

  if (!bank) return <Spinner />

  const qs = bank.questions
  // Review counts follow the Hide-OMM setting, like the Quiz Hub; mastery always uses everything.
  const reviewable = s.settings.hideOmm ? qs.filter((q) => !q.omm) : qs
  const answered = qs.filter((q) => s.answers[q.qid])
  const totalAttempts = Object.values(s.answers).reduce((n, a) => n + a.attempts, 0)
  const totalCorrect = Object.values(s.answers).reduce((n, a) => n + a.correct, 0)
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0
  const today = todayStr()

  const forecast = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(today, i)
    const n = reviewable.filter((q) => {
      const c = s.srs[q.qid]
      if (!c) return false
      return i === 0 ? c.due <= d : c.due === d
    }).length
    return { d, n }
  })
  const maxF = Math.max(1, ...forecast.map((f) => f.n))

  const missed = reviewable.filter((q) => s.answers[q.qid]?.lastCorrect === false)
  const byBlock = (ids) => qs.filter((q) => ids.includes(q.blockId)).map((q) => q.qid)

  const courseRows = COURSES.map((c) => {
    const ids = BLOCKS.filter((b) => b.course === c.id).map((b) => b.id)
    return ids.length ? { label: c.title, pct: masteryOf(byBlock(ids), s.answers) } : null
  }).filter(Boolean)
  const systemRows = SYSTEMS.map((sys) => {
    const ids = BLOCKS.filter((b) => b.systems.includes(sys)).map((b) => b.id)
    return ids.length ? { label: sys, pct: masteryOf(byBlock(ids), s.answers) } : null
  }).filter(Boolean)

  const reportText = s.reports.map((r) => `- [${r.target}] ${r.label}: ${r.note || '(no note)'}`).join('\n')

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Analytics</h1>

      <div className="grid grid-cols-2 gap-3">
        <Stat label="Study streak" value={`${streak(s.studyDays)} day${streak(s.studyDays) === 1 ? '' : 's'}`} />
        <Stat label="Accuracy (all attempts)" value={`${accuracy}%`} />
        <Stat label="Questions seen" value={`${answered.length} / ${qs.length}`} />
        <Stat label="Due today" value={forecast[0].n} />
      </div>

      <Card>
        <h2 className="mb-3 font-semibold">Review forecast (next 7 days)</h2>
        <div className="flex h-28 items-end gap-2">
          {forecast.map((f, i) => (
            <div key={f.d} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[11px] tabular-nums text-slate-500">{f.n}</span>
              <div className="w-full rounded-t-md bg-teal-500" style={{ height: `${(f.n / maxF) * 72}px`, minHeight: f.n ? 4 : 1 }} />
              <span className="text-[10px] text-slate-500">{i === 0 ? 'Today' : formatShort(f.d).split(',')[0]}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-semibold">Mastery by course</h2>
        {courseRows.map((r) => (
          <Bar key={r.label} {...r} />
        ))}
        <h2 className="pt-2 font-semibold">Mastery by organ system</h2>
        {systemRows.map((r) => (
          <Bar key={r.label} {...r} />
        ))}
      </Card>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Missed-question queue</h2>
            <p className="text-sm text-slate-500">{missed.length} questions whose last answer was wrong</p>
          </div>
          <button
            disabled={!missed.length}
            onClick={() => navigate('/quiz/run', { state: quizState('Missed questions', missed) })}
            className="shrink-0 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Drill
          </button>
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-semibold">Reported issues ({s.reports.length})</h2>
        {s.reports.length === 0 ? (
          <p className="text-sm text-slate-500">Use "Report issue" on any question or section. Reports collect here so you can send them to Claude.</p>
        ) : (
          <>
            <ul className="space-y-2">
              {s.reports.map((r) => (
                <li key={r.id} className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 p-2 text-sm dark:bg-slate-800">
                  <span>
                    <span className="block font-medium">{r.label}</span>
                    <span className="text-slate-500">{r.note || '(no note)'}</span>
                  </span>
                  <button onClick={() => removeReport(r.id)} className="shrink-0 text-xs text-slate-400">
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(`Issues to fix in the study app:\n${reportText}`)
                  setMsg('Copied — paste it to Claude.')
                } catch {
                  downloadText('reported-issues.txt', `Issues to fix in the study app:\n${reportText}`, 'text/plain')
                  setMsg('Clipboard unavailable — saved as reported-issues.txt instead.')
                }
              }}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white dark:bg-slate-700"
            >
              Copy issues for Claude
            </button>
          </>
        )}
      </Card>

      <Card className="space-y-3">
        <h2 className="font-semibold">Backup & devices</h2>
        <p className="text-sm text-slate-500">
          Progress is saved on this device/browser only. Export a backup now and then, and import it to move to another device.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => downloadText(`study-backup-${todayStr()}.json`, exportBackup())}
            className="rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white"
          >
            Export backup
          </button>
          <button onClick={() => fileRef.current?.click()} className="rounded-xl border border-slate-300 py-2.5 text-sm font-semibold dark:border-slate-700">
            Import backup
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0]
            if (!f) return
            try {
              importBackup(await f.text())
              setMsg('Backup restored.')
            } catch (err) {
              setMsg(err.message || 'Could not read that file.')
            }
            e.target.value = ''
          }}
        />
        <button
          onClick={() => setSetting('dark', !document.documentElement.classList.contains('dark'))}
          className="w-full rounded-xl border border-slate-300 py-2.5 text-sm dark:border-slate-700"
        >
          Toggle dark mode
        </button>
        {msg && <p className="text-center text-sm text-teal-600">{msg}</p>}
      </Card>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <Card className="p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-0.5 text-xl font-bold">{value}</p>
    </Card>
  )
}

function Bar({ label, pct }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="tabular-nums text-slate-500">{pct}%</span>
      </div>
      <ProgressBar pct={pct} />
    </div>
  )
}
