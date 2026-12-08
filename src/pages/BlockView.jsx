import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { courseById, blockById } from '../data/manifest.js'
import { loadBlock, questionsOf } from '../data/load.js'
import { useStore, masteryOf, markBlockOpened } from '../lib/store.js'
import { quizState } from '../lib/startQuiz.js'
import { Rich } from '../lib/text.jsx'
import Content from '../components/Content.jsx'
import { Accordion, BeyondBadge, Card, Chip, MasteryBadge, ProgressBar, ReportButton, Spinner } from '../components/Bits.jsx'
import { BackIcon } from '../components/Icons.jsx'

export default function BlockView() {
  const { course, slug } = useParams()
  const id = `${course}/${slug}`
  const meta = blockById[id]
  const [block, setBlock] = useState(null)
  const answers = useStore((s) => s.answers)
  const navigate = useNavigate()

  useEffect(() => {
    if (!meta) return
    setBlock(null)
    loadBlock(id).then(setBlock)
    markBlockOpened(id)
  }, [id])

  if (!meta) return <p>Lecture not found.</p>
  if (!block) return <Spinner />

  const qs = questionsOf(block)
  const foundation = qs.filter((q) => q.kind === 'foundation')
  const clinical = qs.filter((q) => q.kind === 'clinical')
  const mastery = masteryOf(qs.map((q) => q.qid), answers)
  const answered = qs.filter((q) => answers[q.qid]).length

  const start = (label, list) => navigate('/quiz/run', { state: quizState(`${block.title} · ${label}`, list) })

  return (
    <div className="space-y-4">
      <Link to={`/course/${block.course}`} className="inline-flex items-center gap-1 text-sm text-slate-500">
        <BackIcon width={18} height={18} /> {courseById[block.course].title}
      </Link>

      <div>
        <h1 className="text-2xl font-bold leading-tight">{block.title}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {block.lecturer} · <span className="break-all">{block.source.split('/').pop()}</span>
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip>{block.discipline}</Chip>
          {block.systems.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>

      <Card>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Mastery</span>
          <span className="flex items-center gap-2 text-sm">
            <MasteryBadge pct={mastery} /> {mastery}%
          </span>
        </div>
        <ProgressBar pct={mastery} />
        <p className="mt-1.5 text-xs text-slate-500">
          {answered}/{qs.length} questions attempted · mastery = share of questions whose latest answer was right
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => start('Foundation', foundation)} className="rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white">
            Foundation quiz ({foundation.length})
          </button>
          <button onClick={() => start('Clinical deep-dive', clinical)} className="rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white dark:bg-slate-700">
            Clinical vignettes ({clinical.length})
          </button>
        </div>
      </Card>

      <Card className="border-teal-200 bg-teal-50/60 dark:border-teal-900 dark:bg-teal-950/30">
        <h2 className="mb-2 font-semibold">High-yield summary</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
          {block.summary.map((s, i) => (
            <li key={i}>
              <Rich text={s} />
            </li>
          ))}
        </ul>
      </Card>

      {block.sections.map((sec, i) => (
        <Accordion key={sec.id} title={sec.title} badge={sec.beyondLecture ? <BeyondBadge /> : null} defaultOpen={i === 0}>
          <Content nodes={sec.nodes} block={block} />
          <ReportButton className="mt-4" target={`${block.id}#${sec.id}`} label={`${block.title} › ${sec.title}`} />
        </Accordion>
      ))}

      <div className="grid grid-cols-2 gap-2 pt-2">
        <button onClick={() => start('Foundation', foundation)} className="rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white">
          Start foundation quiz
        </button>
        <button onClick={() => start('Clinical deep-dive', clinical)} className="rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white dark:bg-slate-700">
          Start clinical vignettes
        </button>
      </div>
    </div>
  )
}
