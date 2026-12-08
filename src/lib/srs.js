import { addDays } from './dates.js'

// SM-2 style scheduling, simplified to right/wrong.
// - Wrong: back tomorrow, ease drops.
// - Right: 3 days, then 7 days, then interval x ease (ease 1.3–2.8).
export function schedule(prev, correct, today) {
  let ef = prev?.ef ?? 2.5
  let reps = prev?.reps ?? 0
  let interval = prev?.interval ?? 0

  if (!correct) {
    reps = 0
    interval = 1
    ef = Math.max(1.3, ef - 0.2)
  } else {
    reps += 1
    if (reps === 1) interval = 3
    else if (reps === 2) interval = 7
    else interval = Math.round(interval * ef)
    ef = Math.min(2.8, ef + 0.05)
  }

  return { ef: Number(ef.toFixed(2)), reps, interval, due: addDays(today, interval), last: today }
}

export function isDue(card, today) {
  return !!card && card.due <= today
}
