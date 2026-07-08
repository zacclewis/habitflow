export function todayStr(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return todayStr(d)
}

export function daysBetween(a, b) {
  return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000)
}

// dates: Set of 'YYYY-MM-DD' with a check-in (done or freeze)
// Returns current streak counting back from today (or yesterday if today not done yet)
export function currentStreak(dates) {
  if (!dates.size) return 0
  let cursor = todayStr()
  if (!dates.has(cursor)) cursor = addDays(cursor, -1)
  let streak = 0
  while (dates.has(cursor)) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

export function longestStreak(dates) {
  const sorted = [...dates].sort()
  let best = 0, run = 0, prev = null
  for (const d of sorted) {
    run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = d
  }
  return best
}

// Is this habit scheduled today? frequency: {type:'daily'} | {type:'days', days:[0..6]} | {type:'weekly', times:n}
export function isDueToday(frequency, date = new Date()) {
  if (!frequency || frequency.type === 'daily') return true
  if (frequency.type === 'days') return frequency.days.includes(date.getDay())
  return true // 'weekly' — always show, user picks which days
}

export function weekStart(d = new Date()) {
  const date = new Date(d)
  const day = (date.getDay() + 6) % 7 // Monday = 0
  date.setDate(date.getDate() - day)
  return todayStr(date)
}
