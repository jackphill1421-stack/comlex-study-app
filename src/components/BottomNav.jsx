import { NavLink, useLocation } from 'react-router-dom'
import { BookIcon, QuizIcon, ChartIcon } from './Icons.jsx'
import { useDueCount } from '../lib/useQuestions.js'

const tabs = [
  { to: '/', label: 'Library', Icon: BookIcon, match: (p) => p === '/' || p.startsWith('/course') || p.startsWith('/block') || p.startsWith('/system') },
  { to: '/quiz', label: 'Quiz Hub', Icon: QuizIcon, match: (p) => p.startsWith('/quiz') },
  { to: '/stats', label: 'Analytics', Icon: ChartIcon, match: (p) => p.startsWith('/stats') },
]

export default function BottomNav() {
  const due = useDueCount()
  const { pathname } = useLocation()
  return (
    <nav className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-2xl grid-cols-3">
        {tabs.map(({ to, label, Icon, match }) => (
          <NavLink
            key={to}
            to={to}
            className={`relative flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium ${
              match(pathname) ? 'text-teal-600 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon />
            {label}
            {to === '/quiz' && due > 0 && (
              <span className="absolute right-[calc(50%-26px)] top-1.5 min-w-[18px] rounded-full bg-rose-500 px-1 text-center text-[10px] font-bold leading-[18px] text-white">
                {due > 99 ? '99+' : due}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
