// Tiny inline formatter used by all block content: **bold**, *italic*, ***bold italic***,
// and italic nested inside bold (**Syphilis (*T. pallidum*)**).
const TOKEN = /(\*\*\*[^*]+\*\*\*|\*\*(?:[^*]|\*[^*\s][^*]*\*)+\*\*|\*[^*\s][^*]*\*)/g

export function Rich({ text }) {
  if (text == null) return null
  const parts = String(text).split(TOKEN)
  return parts.map((p, i) => {
    // split() with one capture group puts the matched tokens at odd indexes
    if (i % 2 === 0) return p ? <span key={i}>{p}</span> : null
    if (p.length > 6 && p.startsWith('***') && p.endsWith('***') && !p.slice(3, -3).includes('*')) {
      return (
        <strong key={i} className="font-semibold text-slate-950 dark:text-white">
          <em>{p.slice(3, -3)}</em>
        </strong>
      )
    }
    if (p.length > 4 && p.startsWith('**') && p.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-950 dark:text-white">
          <Rich text={p.slice(2, -2)} />
        </strong>
      )
    }
    return <em key={i}>{p.slice(1, -1)}</em>
  })
}

// Same text with the formatting marks removed (for alt text, list previews).
export function plain(text) {
  return String(text ?? '').replace(TOKEN, (m) => {
    if (m.startsWith('***') && m.endsWith('***')) return m.slice(3, -3)
    if (m.startsWith('**')) return plain(m.slice(2, -2))
    return m.slice(1, -1)
  })
}
