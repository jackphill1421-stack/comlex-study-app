import { useState } from 'react'
import { masteryTier, addReport } from '../lib/store.js'
import { AlertIcon, ChevronIcon } from './Icons.jsx'

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

export function Chip({ children, active, onClick, className = '' }) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${
        active
          ? 'border-teal-600 bg-teal-600 text-white'
          : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}

export function BeyondBadge() {
  return (
    <span className="ml-1 inline-flex items-center rounded-full bg-violet-100 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-violet-800 dark:bg-violet-950 dark:text-violet-300">
      Beyond lecture
    </span>
  )
}

export function OmmBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal-800 dark:bg-teal-950 dark:text-teal-300">
      OMM
    </span>
  )
}

export function MasteryBadge({ pct }) {
  const tier = masteryTier(pct)
  if (!tier) return null
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${tier.cls}`}>{tier.label}</span>
}

export function ProgressBar({ pct, className = '' }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${className}`}>
      <div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  )
}

export function Accordion({ title, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold">
          {title}
          {badge}
        </span>
        <ChevronIcon className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="border-t border-slate-100 px-4 pb-4 pt-3 dark:border-slate-800">{children}</div>}
    </section>
  )
}

export function ReportButton({ target, label, className = '' }) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(false)

  if (sent) return <span className={`text-xs text-teal-600 dark:text-teal-400 ${className}`}>Reported — listed in Analytics</span>

  return (
    <div className={className}>
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 dark:text-slate-400"
        >
          <AlertIcon width={14} height={14} /> Report issue
        </button>
      ) : (
        <div className="mt-2 space-y-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's wrong? (e.g., wrong answer, typo, contradicts lecture)"
            rows={3}
            className="w-full rounded-lg border border-slate-300 bg-white p-2 text-sm dark:border-slate-600 dark:bg-slate-900"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                addReport(target, label, note.trim())
                setSent(true)
              }}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Save report
            </button>
            <button onClick={() => setOpen(false)} className="rounded-lg px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export function Spinner({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-teal-600" />
      {label}
    </div>
  )
}

export function downloadText(filename, text, type = 'application/json') {
  const blob = new Blob([text], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
