import { Link } from 'react-router-dom'
import { MasteryBadge } from './Bits.jsx'
import { CheckIcon } from './Icons.jsx'

// One lecture line in a list. Finished blocks link to the study guide; pending ones are greyed.
export default function BlockRow({ lecture, done, mastery }) {
  if (!done) {
    return (
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-slate-400 dark:text-slate-500">
        <span className="text-sm">{lecture.title}</span>
        <span className="shrink-0 text-[10px] uppercase tracking-wide">Pending</span>
      </div>
    )
  }
  return (
    <Link to={`/block/${lecture.id}`} className="flex items-center justify-between gap-3 px-4 py-3 active:bg-slate-50 dark:active:bg-slate-800">
      <span className="flex items-center gap-2 text-sm font-medium">
        <CheckIcon width={16} height={16} className="shrink-0 text-teal-600 dark:text-teal-400" />
        {lecture.title}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <MasteryBadge pct={mastery} />
        <span className="text-xs text-slate-500">{mastery}%</span>
      </span>
    </Link>
  )
}
