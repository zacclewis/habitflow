import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { levelProgress, CATEGORY_ICONS } from '../lib/gamification'
import { todayStr, currentStreak, isDueToday } from '../lib/dates'

export default function Dashboard() {
  const { profile } = useAuth()
  const { habits, checkins, checkIn, undoCheckIn, ready } = useData()
  const nav = useNavigate()
  const today = todayStr()
  const lp = levelProgress(profile?.xp || 0)

  const due = habits.filter((h) => isDueToday(h.frequency))
  const later = habits.filter((h) => !isDueToday(h.frequency))
  const doneToday = due.filter((h) => checkins.some((c) => c.habit_id === h.id && c.date === today)).length

  const greeting = () => {
    const h = new Date().getHours()
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  }

  const HabitRow = ({ h }) => {
    const dates = new Set(checkins.filter((c) => c.habit_id === h.id).map((c) => c.date))
    const done = dates.has(today)
    const streak = currentStreak(dates)
    return (
      <div className="card habit-card">
        <button
          className={`check-ring ${done ? 'done' : ''}`}
          onClick={() => (done ? undoCheckIn(h.id) : checkIn(h))}
          aria-label={done ? 'Undo check-in' : 'Check in'}
        >✓</button>
        <div className="info" onClick={() => nav(`/habit/${h.id}`)}>
          <div className="name">{h.icon || CATEGORY_ICONS[h.category]} {h.name}</div>
          <div className="meta">
            <span>{h.category}</span>
            {streak > 0 && <span className="streak-tag">🔥 {streak}</span>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="topbar">
        <div>
          <h1>{greeting()}, {profile?.username || 'friend'}</h1>
          <div className="sub">{doneToday}/{due.length} done today</div>
        </div>
        <div className="pills">
          <span className="pill lvl">⬆ Lv {lp.level}</span>
          <span className="pill coin">🪙 {profile?.coins ?? 0}</span>
        </div>
      </div>

      <div className="page stack">
        <div className="card">
          <div className="spread" style={{ marginBottom: 8 }}>
            <span className="muted">Level {lp.level}</span>
            <span className="muted">{lp.current}/{lp.needed} XP</span>
          </div>
          <div className="xpbar"><div style={{ width: `${lp.pct}%` }} /></div>
        </div>

        {ready && habits.length === 0 && (
          <div className="empty">
            <div className="big">🌱</div>
            <p>No habits yet. Your first one earns a badge.</p>
          </div>
        )}

        {due.length > 0 && <div className="section-title">Today</div>}
        {due.map((h) => <HabitRow key={h.id} h={h} />)}

        {later.length > 0 && <div className="section-title">Not scheduled today</div>}
        {later.map((h) => <HabitRow key={h.id} h={h} />)}

        <Link to="/habit/new"><button className="btn">+ New habit</button></Link>
      </div>
    </>
  )
}
