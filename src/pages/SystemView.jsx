import { Link, useParams } from 'react-router-dom'
import { BLOCKS, courseById } from '../data/manifest.js'
import { useStore, masteryOf } from '../lib/store.js'
import { useBank } from '../lib/useQuestions.js'
import BlockRow from '../components/BlockRow.jsx'
import { BackIcon } from '../components/Icons.jsx'

export default function SystemView() {
  const system = decodeURIComponent(useParams().system)
  const answers = useStore((s) => s.answers)
  const bank = useBank()
  const blocks = BLOCKS.filter((b) => b.systems.includes(system))
  const mastery = (id) => masteryOf(bank?.questions.filter((q) => q.blockId === id).map((q) => q.qid) || [], answers)

  return (
    <div className="space-y-4">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-slate-500">
        <BackIcon width={18} height={18} /> Library
      </Link>
      <h1 className="text-2xl font-bold">{system}</h1>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {blocks.map((b) => (
          <div key={b.id}>
            <BlockRow lecture={b} done mastery={mastery(b.id)} />
            <p className="-mt-2 px-4 pb-2 pl-10 text-xs text-slate-400">{courseById[b.course].title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
