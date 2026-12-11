import { Rich } from '../lib/text.jsx'
import { BeyondBadge, OmmBadge, ReportButton } from './Bits.jsx'
import { StrikeIcon, CheckIcon, XIcon } from './Icons.jsx'

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

// Abbreviations and initials that end in a period but don't end a sentence.
const ABBR = /^(e\.g|i\.e|vs|etc|approx|Dr|Mr|Mrs|Ms|St|Fig|No|ca|cf|([A-Z]\.)*[A-Z])\.$/

// Splits a stem into sentences for the highlighter. Never splits inside **bold** or *italic*
// (so formatting survives), after a decimal point, or after an abbreviation like "E." or "e.g.".
export function sentences(text) {
  const s = String(text)
  const out = []
  let start = 0
  let bold = false
  let ital = false
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '*') {
      if (s[i + 1] === '*') {
        bold = !bold
        i++
      } else ital = !ital
      continue
    }
    if (bold || ital || !'.?!'.includes(s[i])) continue
    let j = i + 1
    while (j < s.length && '.?!"\')]”’'.includes(s[j])) j++
    if (j < s.length && !/\s/.test(s[j])) continue
    const word = s.slice(start, i + 1).match(/(\S+)$/)?.[1].replace(/^[*("'“‘[]+/, '') || ''
    if (s[i] === '.' && ABBR.test(word)) continue
    while (j < s.length && /\s/.test(s[j])) j++
    out.push(s.slice(start, j))
    start = j
    i = j - 1
  }
  if (start < s.length) out.push(s.slice(start))
  return out.length ? out : [s]
}

// One question. Used both while answering and when reviewing results.
export default function QuestionView({
  q,
  number,
  pick,
  onPick,
  revealed,
  struck = [],
  onStrike,
  highlights = [],
  onHighlight,
  hlMode,
}) {
  const parts = sentences(q.stem)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-slate-700 dark:text-slate-200">Question {number}</span>
        <span>· {q.blockTitle}</span>
        <span>· {q.kind === 'clinical' ? 'Clinical vignette' : 'Foundation'}</span>
        {q.omm && <OmmBadge />}
        {q.beyondLecture && <BeyondBadge />}
      </div>

      <p className="text-[16px] leading-relaxed">
        {parts.map((s, i) => (
          <span
            key={i}
            onClick={hlMode && onHighlight ? () => onHighlight(i) : undefined}
            className={`${highlights.includes(i) ? 'rounded bg-yellow-200 dark:bg-yellow-700/60' : ''} ${
              hlMode ? 'cursor-pointer underline decoration-dotted decoration-slate-400 underline-offset-4' : ''
            }`}
          >
            <Rich text={s} />
          </span>
        ))}
      </p>

      <div className="space-y-2">
        {q.choices.map((c, i) => {
          const isPick = pick === i
          const isRight = i === q.answer
          const isStruck = struck.includes(i)
          let cls = 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
          if (revealed && isRight) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
          else if (revealed && isPick) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
          else if (isPick) cls = 'border-teal-600 bg-teal-50 ring-1 ring-teal-600 dark:bg-teal-950/50'
          return (
            <div key={i} className={`rounded-xl border ${cls}`}>
              <div className="flex items-stretch">
                <button
                  disabled={revealed || !onPick}
                  onClick={() => onPick?.(i)}
                  className={`flex flex-1 items-start gap-3 p-3 text-left text-[15px] ${isStruck ? 'text-slate-400 line-through' : ''}`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isPick ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="pt-0.5">
                    <Rich text={c.text} />
                  </span>
                  {revealed && isRight && <CheckIcon className="ml-auto shrink-0 text-emerald-600" />}
                  {revealed && isPick && !isRight && <XIcon className="ml-auto shrink-0 text-rose-600" />}
                </button>
                {!revealed && onStrike && (
                  <button
                    onClick={() => onStrike(i)}
                    className={`px-3 ${isStruck ? 'text-rose-500' : 'text-slate-300 dark:text-slate-600'}`}
                    aria-label={`Strike out choice ${LETTERS[i]}`}
                  >
                    <StrikeIcon width={18} height={18} />
                  </button>
                )}
              </div>
              {revealed && c.why && (
                <p className="border-t border-slate-200/70 px-3 pb-3 pt-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  <Rich text={c.why} />
                </p>
              )}
            </div>
          )
        })}
      </div>

      {revealed && (
        <div className="rounded-xl border-l-4 border-teal-500 bg-teal-50 p-3 text-[15px] leading-relaxed dark:bg-teal-950/40">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide">
            Answer: {LETTERS[q.answer]} {pick === q.answer ? '· you got it' : pick == null ? '· not answered' : `· you chose ${LETTERS[pick]}`}
          </p>
          <Rich text={q.explanation} />
          <ReportButton className="mt-3" target={q.qid} label={`${q.blockTitle} › ${q.id}`} />
        </div>
      )}
    </div>
  )
}
