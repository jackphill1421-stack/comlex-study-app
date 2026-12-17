import { useState } from 'react'
import { Rich, plain } from '../lib/text.jsx'
import { BeyondBadge } from './Bits.jsx'
import { XIcon } from './Icons.jsx'

// Renders the content nodes inside a block's study-guide section.
// Node types: p, list, table, callout, svg, slide, heading.
export default function Content({ nodes, block }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
      {nodes.map((n, i) => (
        <Node key={i} node={n} block={block} />
      ))}
    </div>
  )
}

function Node({ node, block }) {
  const beyond = node.beyondLecture ? <BeyondBadge /> : null
  switch (node.type) {
    case 'heading':
      return (
        <h4 className="pt-2 text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
          <Rich text={node.text} />
          {beyond}
        </h4>
      )
    case 'p':
      return (
        <p>
          <Rich text={node.text} />
          {beyond}
        </p>
      )
    case 'list':
      return (
        <div>
          {node.title && (
            <p className="mb-1 font-semibold text-slate-900 dark:text-white">
              <Rich text={node.title} />
              {beyond}
            </p>
          )}
          <List items={node.items} ordered={node.ordered} />
          {!node.title && beyond}
        </div>
      )
    case 'table':
      return <Table node={node} beyond={beyond} />
    case 'callout':
      return <Callout node={node} beyond={beyond} />
    case 'svg':
      return (
        <figure className="space-y-2">
          {node.title && (
            <figcaption className="text-sm font-semibold text-slate-900 dark:text-white">
              {node.title}
              {beyond}
            </figcaption>
          )}
          <div
            className="diagram overflow-x-auto rounded-xl border border-slate-200 bg-[var(--paper)] p-2 dark:border-slate-700"
            dangerouslySetInnerHTML={{ __html: node.svg }}
          />
          {node.caption && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <Rich text={node.caption} />
            </p>
          )}
        </figure>
      )
    case 'slide':
      return <SlideFigure node={node} block={block} />
    default:
      return null
  }
}

function List({ items, ordered }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={`space-y-1.5 pl-5 ${ordered ? 'list-decimal' : 'list-disc'} marker:text-slate-400`}>
      {items.map((it, i) =>
        typeof it === 'string' ? (
          <li key={i}>
            <Rich text={it} />
          </li>
        ) : (
          <li key={i}>
            <Rich text={it.text} />
            {it.beyondLecture && <BeyondBadge />}
            {it.sub && (
              <div className="mt-1">
                <List items={it.sub} />
              </div>
            )}
          </li>
        ),
      )}
    </Tag>
  )
}

function Table({ node, beyond }) {
  return (
    <div>
      {node.title && (
        <p className="mb-1.5 text-sm font-semibold text-slate-900 dark:text-white">
          <Rich text={node.title} />
          {beyond}
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
          <thead className="bg-slate-100 dark:bg-slate-800">
            <tr>
              {node.head.map((h, i) => (
                <th key={i} className="px-3 py-2 font-semibold text-slate-900 dark:text-white">
                  <Rich text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {node.rows.map((row, r) => (
              <tr key={r} className="border-t border-slate-200 align-top dark:border-slate-700">
                {row.map((cell, c) => (
                  <td key={c} className={`px-3 py-2 ${c === 0 ? 'font-medium text-slate-900 dark:text-slate-100' : ''}`}>
                    <Rich text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {node.caption && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          <Rich text={node.caption} />
        </p>
      )}
    </div>
  )
}

const CALLOUTS = {
  boards: { label: 'How COMLEX tests this', cls: 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/40' },
  mechanism: { label: 'Why it happens', cls: 'border-sky-300 bg-sky-50 dark:border-sky-700 dark:bg-sky-950/40' },
  omm: { label: 'OPP / OMM link', cls: 'border-teal-300 bg-teal-50 dark:border-teal-700 dark:bg-teal-950/40' },
  warn: { label: 'Heads up', cls: 'border-rose-300 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/40' },
  mnemonic: { label: 'Memory hook', cls: 'border-violet-300 bg-violet-50 dark:border-violet-700 dark:bg-violet-950/40' },
  note: { label: 'Note', cls: 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60' },
}

function Callout({ node, beyond }) {
  const v = CALLOUTS[node.variant] || CALLOUTS.note
  return (
    <div className={`rounded-xl border-l-4 p-3 ${v.cls}`}>
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-900 dark:text-white">
        {node.title || v.label}
        {beyond}
      </p>
      {node.text && (
        <p>
          <Rich text={node.text} />
        </p>
      )}
      {node.items && <List items={node.items} />}
    </div>
  )
}

const FAILURE_TEXT = {
  offline: "You're offline, and this slide hasn't been saved on this device yet. It will load once you're back online.",
  signin:
    'The site asked for a sign-in instead of sending the image. The study site is protected by Netlify team login, and that login has expired on this device. Open the site in your browser (Safari on iPhone), sign in to Netlify, then come back and tap Retry.',
  missing: "This slide image isn't on the site. Use the report button so it can be fixed.",
  unreachable: "Couldn't reach the site to load this slide. Check your connection and tap Retry.",
}

function SlideFigure({ node, block }) {
  const [zoom, setZoom] = useState(false)
  // null = loading/shown; otherwise why the image failed: 'offline' | 'signin' | 'missing' | 'unreachable'
  const [failure, setFailure] = useState(null)
  const [retry, setRetry] = useState(0)
  const n = String(node.n).padStart(2, '0')
  const base = `${import.meta.env.BASE_URL}slides/${block.id}/slide-${n}.webp`
  // A new query string on each retry forces a real network request (the service worker
  // strips it again before caching, so the slide is stored under one key).
  const src = retry ? `${base}?r=${retry}` : base
  const missing = failure !== null

  const diagnose = async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return setFailure('offline')
    try {
      const res = await fetch(`${base}?probe=${Date.now()}`, { cache: 'no-store', credentials: 'include', redirect: 'manual' })
      // A redirect (to a login page) shows up as an opaque redirect.
      if (res.type === 'opaqueredirect') return setFailure('signin')
      const type = res.headers.get('content-type') || ''
      if (res.status === 401 || res.status === 403 || (res.ok && !type.startsWith('image/'))) return setFailure('signin')
      if (res.status === 404) return setFailure('missing')
      setFailure('unreachable')
    } catch {
      setFailure(navigator.onLine === false ? 'offline' : 'unreachable')
    }
  }
  const sourceName = block.source.split('/').pop()

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
      {missing ? (
        <div className="space-y-2 bg-slate-100 p-4 text-xs text-slate-500 dark:bg-slate-800">
          <p>{FAILURE_TEXT[failure] || FAILURE_TEXT.unreachable}</p>
          <button
            onClick={() => {
              setRetry((r) => r + 1)
              setFailure(null)
            }}
            className="rounded-lg border border-slate-300 px-3 py-1 font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            Retry
          </button>
        </div>
      ) : (
        <button onClick={() => setZoom(true)} className="block w-full bg-white" aria-label="Enlarge slide">
          <img key={retry} src={src} alt={plain(node.caption)} loading="lazy" className="w-full" onError={diagnose} />
        </button>
      )}
      <figcaption className="space-y-1.5 bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {sourceName} — Slide {node.n} · tap to enlarge
        </p>
        <p>
          <Rich text={node.caption} />
        </p>
        {node.identify && (
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">Identify:</p>
            <List items={node.identify} />
          </div>
        )}
      </figcaption>
      {zoom && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95" onClick={() => setZoom(false)}>
          <div className="flex justify-end p-3 pt-safe">
            <button className="rounded-full bg-white/10 p-2 text-white" aria-label="Close">
              <XIcon />
            </button>
          </div>
          <div className="flex-1 overflow-auto" onClick={(e) => e.stopPropagation()}>
            <img src={src} alt={plain(node.caption)} className="mx-auto w-[200%] max-w-none sm:w-full sm:max-w-full" />
          </div>
          <p className="p-3 text-center text-xs text-slate-300">Scroll / pinch to inspect · tap outside to close</p>
        </div>
      )}
    </figure>
  )
}
