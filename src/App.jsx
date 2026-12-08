import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Library from './pages/Library.jsx'
import CourseView from './pages/CourseView.jsx'
import SystemView from './pages/SystemView.jsx'
import BlockView from './pages/BlockView.jsx'
import QuizHub from './pages/QuizHub.jsx'
import QuizRun from './pages/QuizRun.jsx'
import Analytics from './pages/Analytics.jsx'

export default function App() {
  const { pathname } = useLocation()
  const inQuiz = pathname === '/quiz/run'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen">
      {!inQuiz && <Header />}
      <main className={`mx-auto max-w-2xl px-4 ${inQuiz ? 'pb-8' : 'pb-28 pt-4'}`}>
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/course/:courseId" element={<CourseView />} />
          <Route path="/system/:system" element={<SystemView />} />
          <Route path="/block/:course/:slug" element={<BlockView />} />
          <Route path="/quiz" element={<QuizHub />} />
          <Route path="/quiz/run" element={<QuizRun />} />
          <Route path="/stats" element={<Analytics />} />
          <Route path="*" element={<Library />} />
        </Routes>
      </main>
      {!inQuiz && <BottomNav />}
    </div>
  )
}
