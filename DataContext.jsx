import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { levelProgress, BADGES } from '../lib/gamification'
import { supabase } from '../lib/supabase'

export default function Profile() {
  const { profile, refreshProfile } = useAuth()
  const { badges, inventory, checkins, showToast } = useData()
  const lp = levelProgress(profile?.xp || 0)
  const owned = badges.map((b) => b.badge_type)
  const avatars = inventory.filter((i) => i.shop_items?.type === 'avatar')

  const setAvatar = async (emoji) => {
    await supabase.from('profiles').update({ avatar: emoji }).eq('id', profile.id)
    refreshProfile()
    showToast({ kind: 'xp', text: 'Avatar updated' })
  }

  return (
    <div className="page stack">
      <div className="card" style={{ textAlign: 'center', padding: 24 }}>
        <div className="avatar" style={{ width: 64, height: 64, fontSize: 30, margin: '0 auto 10px' }}>
          {profile?.avatar || '🌊'}
        </div>
        <h2>{profile?.username}</h2>
        <div className="muted" style={{ margin: '4px 0 14px' }}>
          Level {lp.level} · {profile?.xp ?? 0} XP · 🪙 {profile?.coins ?? 0} · {checkins.length} check-ins
        </div>
        <div className="xpbar"><div style={{ width: `${lp.pct}%` }} /></div>
        <div className="muted" style={{ marginTop: 6 }}>{lp.needed - lp.current} XP to level {lp.level + 1}</div>
      </div>

      {avatars.length > 0 && (
        <div className="card">
          <b style={{ fontSize: 14 }}>Your avatars</b>
          <div className="chip-row" style={{ marginTop: 10 }}>
            {avatars.map((a) => (
              <button key={a.id} className={`chip ${profile?.avatar === a.shop_items.emoji ? 'on' : ''}`}
                onClick={() => setAvatar(a.shop_items.emoji)}>
                {a.shop_items.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="section-title">Badges ({owned.length}/{Object.keys(BADGES).length})</div>
      <div className="badge-grid">
        {Object.entries(BADGES).map(([key, b]) => (
          <div key={key} className={`card badge-tile ${owned.includes(key) ? '' : 'locked'}`}>
            <div className="icon">{b.icon}</div>
            <div className="bname">{b.name}</div>
            <div className="muted" style={{ fontSize: 10.5 }}>{b.desc}</div>
          </div>
        ))}
      </div>

      <Link to="/settings"><button className="btn ghost">Settings</button></Link>
    </div>
  )
}
