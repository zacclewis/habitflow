// ── Gamification rules ────────────────────────────────────────────────

export const BASE_XP = 10
export const BASE_COINS = 5

// Streak bonus: +1 XP per day of current streak, capped at +30
export function xpForCheckin(streak) {
  return BASE_XP + Math.min(streak, 30)
}

export function coinsForCheckin(streak) {
  let coins = BASE_COINS
  if (streak === 7) coins += 25
  if (streak === 30) coins += 100
  if (streak === 100) coins += 500
  return coins
}

// Level curve: level n needs 100 * n^2 total XP → lvl 2 @ 400, lvl 3 @ 900…
export function levelFromXp(xp) {
  return Math.max(1, Math.floor(Math.sqrt(xp / 100)))
}
export function xpForLevel(level) {
  return 100 * level * level
}
export function levelProgress(xp) {
  const level = levelFromXp(xp)
  const cur = xpForLevel(level)
  const next = xpForLevel(level + 1)
  return { level, current: xp - cur, needed: next - cur, pct: Math.min(100, Math.round(((xp - cur) / (next - cur)) * 100)) }
}

// ── Badges ────────────────────────────────────────────────────────────
export const BADGES = {
  first_habit: { icon: '🌱', name: 'First Step', desc: 'Created your first habit' },
  streak_7: { icon: '🔥', name: 'On Fire', desc: '7-day streak on a habit' },
  streak_30: { icon: '⚡', name: 'Unstoppable', desc: '30-day streak on a habit' },
  streak_100: { icon: '💎', name: 'Diamond Mind', desc: '100-day streak on a habit' },
  checkins_100: { icon: '💯', name: 'Centurion', desc: '100 total check-ins' },
  comeback: { icon: '🕊️', name: 'Comeback', desc: 'Returned after a break of 3+ days' },
  cat_health: { icon: '💪', name: 'Body Builder', desc: '10 check-ins in Health' },
  cat_mind: { icon: '🧠', name: 'Deep Mind', desc: '10 check-ins in Mindfulness' },
  cat_productivity: { icon: '🎯', name: 'Operator', desc: '10 check-ins in Productivity' },
  cat_finance: { icon: '📈', name: 'Stacker', desc: '10 check-ins in Finance' },
  cat_spiritual: { icon: '🙏', name: 'Grounded', desc: '10 check-ins in Spiritual' },
}

const CATEGORY_BADGE = {
  Health: 'cat_health',
  Mindfulness: 'cat_mind',
  Productivity: 'cat_productivity',
  Finance: 'cat_finance',
  Spiritual: 'cat_spiritual',
}

// Decide which new badges were earned after a check-in.
export function evaluateBadges({ owned, streak, totalCheckins, category, categoryCheckins, daysSinceLast }) {
  const earned = []
  const has = (k) => owned.includes(k) || earned.includes(k)
  if (streak >= 7 && !has('streak_7')) earned.push('streak_7')
  if (streak >= 30 && !has('streak_30')) earned.push('streak_30')
  if (streak >= 100 && !has('streak_100')) earned.push('streak_100')
  if (totalCheckins >= 100 && !has('checkins_100')) earned.push('checkins_100')
  if (daysSinceLast >= 3 && totalCheckins > 1 && !has('comeback')) earned.push('comeback')
  const catBadge = CATEGORY_BADGE[category]
  if (catBadge && categoryCheckins >= 10 && !has(catBadge)) earned.push(catBadge)
  return earned
}

// ── Categories & templates ────────────────────────────────────────────
export const CATEGORIES = ['Health', 'Productivity', 'Mindfulness', 'Finance', 'Spiritual', 'Custom']

export const TEMPLATES = [
  { name: 'Drink 2L of water', category: 'Health', icon: '💧' },
  { name: 'Work out', category: 'Health', icon: '🏋️' },
  { name: 'Walk 30 minutes', category: 'Health', icon: '🚶' },
  { name: 'Read 10 pages', category: 'Mindfulness', icon: '📖' },
  { name: 'Meditate 10 minutes', category: 'Mindfulness', icon: '🧘' },
  { name: 'Journal', category: 'Mindfulness', icon: '✍️' },
  { name: 'Deep work session', category: 'Productivity', icon: '🎯' },
  { name: 'Plan tomorrow', category: 'Productivity', icon: '🗓️' },
  { name: 'No-spend day', category: 'Finance', icon: '🔒' },
  { name: 'Track expenses', category: 'Finance', icon: '📊' },
  { name: 'Morning prayer', category: 'Spiritual', icon: '🙏' },
  { name: 'Gratitude list', category: 'Spiritual', icon: '🌅' },
]

export const CATEGORY_ICONS = {
  Health: '💪', Productivity: '🎯', Mindfulness: '🧠', Finance: '📈', Spiritual: '🙏', Custom: '⭐',
}
