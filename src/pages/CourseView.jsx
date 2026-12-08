import { Link, useParams } from 'react-router-dom'
import { courseById, blockById } from '../data/manifest.js'
import { inventory } from '../data/inventory.js'
import { useStore, masteryOf } from '../lib/store.js'
import { useBank } from '../lib/useQuestions.js'
import BlockRow from '../components/BlockRow.jsx'
import { BackIcon } from '../components/Icons.jsx'

export default function CourseView() {
  const { courseId } = useParams()
  const course = courseById[courseId]
  const answers = useStore((s) => s.answers)
  const bank = useBank()

  if (!course) return <p>Course not found.</p>

  const mastery = (id) => masteryOf(bank?.questions.filter((q) => q.blockId === id).map((q) => q.qid) || [], answers)

  return (
    <div className="space-y-4">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-500">
        <BackIcon width={18} height={18} /> Library
      </Link>
      <h1 className="text-2xl font-bold">{course.title}</h1>
      {course.groups.map((g) => {
        const lectures = inventory.filter((l) => l.course === course.id && l.group === g.id)
        if (!lectures.length) return null
        // finished lectures first
        lectures.sort((a, b) => (blockById[b.id] ? 1 : 0) - (blockById[a.id] ? 1 : 0))
        const done = lectures.filter((l) => blockById[l.id]).length
        return (
          <section key={g.id}>
            <div className="mb-1.5 flex items-baseline justify-between px-1">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{g.title}</h2>
              <span className="text-xs text-slate-400">
                {done}/{lectures.length}
              </span>
            </div>
            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {lectures.map((l) => (
                <BlockRow key={l.id} lecture={l} done={!!blockById[l.id]} mastery={mastery(l.id)} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
