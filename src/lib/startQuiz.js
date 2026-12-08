import { getState } from './store.js'
import { shuffle } from '../data/load.js'

// Builds the router state for a quiz session. Respects the Hide-OMM and Timed settings.
export function quizState(title, questions, { shuffleQs = true, timed } = {}) {
  const s = getState().settings
  let qs = s.hideOmm ? questions.filter((q) => !q.omm) : questions
  if (shuffleQs) qs = shuffle(qs)
  return { title, questions: qs, timed: timed ?? !!s.timed, startedAt: Date.now() }
}
