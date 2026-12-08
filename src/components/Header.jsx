import { useStore, setSetting } from '../lib/store.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

export default function Header() {
  const dark = useStore((s) => s.settings.dark)
  const isDark = dark ?? document.documentElement.classList.contains('dark')

  return (
    <header className="pt-safe sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">L1</div>
          <span className="font-semibold tracking-tight">COMLEX L1 Study</span>
        </div>
        <button
          onClick={() => setSetting('dark', !isDark)}
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
