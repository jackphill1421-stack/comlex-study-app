import { getState } from './store.js'
import { shuffle } from '../data/load.js'

// Shuffles one question's answer choices and remaps the answer index, so the
// correct letter is random each session (the source files skew heavily toward B).
// Saved progress keys on q.qid and records only right/wrong, so this is safe.
export function shuffleChoices(q) {
  const order = shuffle(q.choices.map((_, i) => i))
  return { ...q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) }
}

// Builds the router state for a quiz session. Respects the Hide-OMM and Timed settings.
export function quizState(title, questions, { shuffleQs = true, timed } = {}) {
  const s = getState().settings
  let qs = s.hideOmm ? questions.filter((q) => !q.omm) : questions
  if (shuffleQs) qs = shuffle(qs)
  qs = qs.map(shuffleChoices)
  return { title, questions: qs, timed: timed ?? !!s.timed, startedAt: Date.now() }
}
