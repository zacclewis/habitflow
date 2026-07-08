import { useData } from '../context/DataContext'
import { todayStr, addDays } from '../lib/dates'
import { CATEGORY_ICONS } from '../lib/gamification'

export default function Stats() {
  const { habits, checkins } = useData()

  // Last 7 days check-in counts
  const week = []
  for (let i = 6; i >= 0; i--) {
    const d = addDays(todayStr(), -i)
    week.push({ d, label: ['Su','Mo','Tu','We','Th','Fr','Sa'][new Date(d + 'T12:00:00').getDay()], n: checkins.filter((c) => c.date === d).length })
  }
  const maxWeek = Math.max(1, ...week.map((w) => w.n))

  // Last 4 weeks completion rate (of possible = habits × 7)
  const monthWeeks = []
  for (let w = 3; w >= 0; w--) {
    const start = addDays(todayStr(), -(w * 7 + 6))
    const end = addDays(todayStr(), -(w * 7))
    const n = checkins.filter((c) => c.date >= start && c.date <= end).length
    const possible = Math.max(1, habits.length * 7)
    monthWeeks.push({ label: w === 0 ? 'This wk' : `${w}w ago`, pct: Math.min(100, Math.round((n / possible) * 100)) })
  }

  // Consistency score: last 30 days completion vs possible
  const last30 = checkins.filter((c) => c.date >= addDays(todayStr(), -29)).length
  const consistency = habits.length ? Math.min(100, Math.round((last30 / (habits.length * 30)) * 100)) : 0

  // Per-category
  const byCat = {}
  for (const c of checkins) {
    const h = habits.find((x) => x.id === c.habit_id)
    if (!h) continue
    byCat[h.category] = (byCat[h.category] || 0) + 1
  }
  const catRows = Object.entries(byCat).sort((a, b) => b[1] - a[1])

  return (
    <div className="page stack">
      <h2>Your progress</h2>

      <div className="card" style={{ textAlign: 'center' }}>
        <div className="muted">Consistency score · last 30 days</div>
        <div className="display" style={{ fontSize: 46, fontWeight: 800, color: 'var(--lagoon)', margin: '6px 0' }}>{consistency}</div>
        <div className="xpbar"><div style={{ width: `${consistency}%` }} /></div>
      </div>

      <div className="card">
        <b style={{ fontSize: 14 }}>Check-ins this week</b>
        <div className="bars" style={{ marginTop: 12 }}>
          {week.map((w) => <div key={w.d} className="bar" style={{ height: `${(w.n / maxWeek) * 100}%` }} title={`${w.n}`} />)}
        </div>
        <div className="bars-labels">{week.map((w) => <span key={w.d}>{w.label}</span>)}</div>
      </div>

      <div className="card">
        <b style={{ fontSize: 14 }}>Weekly completion rate</b>
        <div className="bars" style={{ marginTop: 12 }}>
          {monthWeeks.map((w) => <div key={w.label} className="bar" style={{ height: `${w.pct}%`, background: 'var(--mint)' }} title={`${w.pct}%`} />)}
        </div>
        <div className="bars-labels">{monthWeeks.map((w) => <span key={w.label}>{w.label}</span>)}</div>
      </div>

      {catRows.length > 0 && (
        <div className="card">
          <b style={{ fontSize: 14 }}>By category</b>
          <div className="stack" style={{ marginTop: 12, gap: 8 }}>
            {catRows.map(([cat, n]) => (
              <div key={cat} className="spread">
                <span style={{ fontSize: 14 }}>{CATEGORY_ICONS[cat]} {cat}</span>
                <b>{n}</b>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
