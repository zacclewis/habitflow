import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    setBusy(true); setMsg(null)
    try {
      if (mode === 'signup') {
        if (!username.trim() || username.trim().length < 3) throw new Error('Username needs at least 3 characters.')
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { data: { username: username.trim().toLowerCase() } },
        })
        if (error) throw error
        setMsg({ ok: true, text: 'Account created. If email confirmation is on, check your inbox — otherwise you are in.' })
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (e) {
      setMsg({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  return (
    <div className="app" style={{ paddingBottom: 0 }}>
      <div className="auth-hero">
        <div className="logo">🌊</div>
        <h1>HabitFlow</h1>
        <p>Small daily wins. Streaks, XP, and friends who keep you honest.</p>
      </div>
      <div className="auth-form">
        <div className="chip-row" style={{ marginBottom: 18 }}>
          <button className={`chip ${mode === 'login' ? 'on' : ''}`} onClick={() => setMode('login')}>Log in</button>
          <button className={`chip ${mode === 'signup' ? 'on' : ''}`} onClick={() => setMode('signup')}>Create account</button>
        </div>
        {mode === 'signup' && (
          <div className="field">
            <label>Username (shown on leaderboards)</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="zacc" autoCapitalize="none" />
          </div>
        )}
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoCapitalize="none" />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        {msg && <p style={{ color: msg.ok ? 'var(--lagoon)' : 'var(--danger)', fontSize: 13.5, marginBottom: 12 }}>{msg.text}</p>}
        <button className="btn" onClick={submit} disabled={busy || !email || !password}>
          {busy ? 'One moment…' : mode === 'login' ? 'Log in' : 'Create account'}
        </button>
      </div>
    </div>
  )
}
