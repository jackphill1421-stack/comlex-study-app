import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COURSES, SYSTEMS, BLOCKS } from '../data/manifest.js'
import { inventory } from '../data/inventory.js'
import { useStore, masteryOf, streak } from '../lib/store.js'
import { useBank, useDueCount } from '../lib/useQuestions.js'
import { Card, ProgressBar, Chip } from '../components/Bits.jsx'

export default function Library() {
  const [view, setView] = useState('course')
  const answers = useStore((s) => s.answers)
  const studyDays = useStore((s) => s.studyDays)
  const bank = useBank()
  const due = useDueCount()

  const qidsByBlock = {}
  bank?.questions.forEach((q) => {
    ;(qidsByBlock[q.blockId] ||= []).push(q.qid)
  })
  const blockMastery = (id) => masteryOf(qidsByBlock[id] || [], answers)

  const totalDone = BLOCKS.length
  const total = inventory.length

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Lectures converted</p>
          <p className="text-2xl font-bold">
            {totalDone} <span className="text-base font-medium text-slate-400">/ {total}</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 dark:text-slate-400">Streak</p>
          <p className="text-2xl font-bold">{streak(studyDays)}🔥</p>
        </div>
        <Link to="/quiz" className="rounded-xl bg-teal-600 px-3 py-2 text-center text-sm font-semibold text-white">
          {due > 0 ? `${due} due` : 'Quiz'}
        </Link>
      </Card>

      <div className="flex gap-2">
        <Chip active={view === 'course'} onClick={() => setView('course')}>
          By course
        </Chip>
        <Chip active={view === 'system'} onClick={() => setView('system')}>
          By organ system
        </Chip>
      </div>

      {view === 'course' ? (
        <div className="space-y-3">
          {COURSES.map((c) => {
            const lectures = inventory.filter((l) => l.course === c.id)
            const done = BLOCKS.filter((b) => b.course === c.id)
            const avg = done.length ? Math.round(done.reduce((s, b) => s + blockMastery(b.id), 0) / done.length) : 0
            return (
              <Link key={c.id} to={`/course/${c.id}`} className="block">
                <Card className="transition active:scale-[0.99]">
                  <div className="flex items-center gap-3">
                    <span className={`h-10 w-1.5 rounded-full ${c.accent}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between">
                        <h2 className="font-semibold">{c.title}</h2>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {done.length}/{lectures.length} lectures
                        </span>
                      </div>
                      <ProgressBar pct={(done.length / Math.max(1, lectures.length)) * 100} className="mt-2" />
                      {done.length > 0 && (
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Mastery {avg}%</p>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {SYSTEMS.map((sys) => {
            const blocks = BLOCKS.filter((b) => b.systems.includes(sys))
            if (!blocks.length) return null
            const avg = Math.round(blocks.reduce((s, b) => s + blockMastery(b.id), 0) / blocks.length)
            return (
              <Link key={sys} to={`/system/${encodeURIComponent(sys)}`} className="block">
                <Card>
                  <div className="flex items-baseline justify-between">
                    <h2 className="font-semibold">{sys}</h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{blocks.length} blocks</span>
                  </div>
                  <ProgressBar pct={avg} className="mt-2" />
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Mastery {avg}%</p>
                </Card>
              </Link>
            )
          })}
          <p className="px-1 text-xs text-slate-500">Systems appear here once at least one tagged lecture is finished.</p>
        </div>
      )}
    </div>
  )
}
