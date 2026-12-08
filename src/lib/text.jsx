// Tiny inline formatter used by all block content: **bold** and *italic*.
const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g

export function Rich({ text }) {
  if (text == null) return null
  const parts = String(text).split(TOKEN)
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-950 dark:text-white">
          {p.slice(2, -2)}
        </strong>
      )
    }
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>
    return <span key={i}>{p}</span>
  })
}

export function plain(text) {
  return String(text ?? '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
}
