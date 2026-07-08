import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { DataProvider, useData } from './context/DataContext'
import { isConfigured } from './lib/supabase'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import HabitDetail from './pages/HabitDetail'
import HabitForm from './pages/HabitForm'
import Stats from './pages/Stats'
import Profile from './pages/Profile'
import Shop from './pages/Shop'
import Friends from './pages/Friends'
import Settings from './pages/Settings'

function Nav() {
  const tabs = [
    { to: '/', ico: '🏠', label: 'Home' },
    { to: '/stats', ico: '📊', label: 'Stats' },
    { to: '/shop', ico: '🛒', label: 'Shop' },
    { to: '/friends', ico: '🏆', label: 'Friends' },
    { to: '/profile', ico: '👤', label: 'Profile' },
  ]
  return (
    <nav className="bottomnav">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="ico">{t.ico}</span>{t.label}
        </NavLink>
      ))}
    </nav>
  )
}

function Toast() {
  const { toast } = useData()
  if (!toast) return null
  return <div className={`toast ${toast.kind === 'error' ? 'error' : ''}`}>{toast.text}</div>
}

function Shell() {
  const { session, loading } = useAuth()
  if (loading) return <div className="empty" style={{ paddingTop: 120 }}>Loading…</div>
  if (!session) return <Auth />
  return (
    <DataProvider>
      <div className="app">
        <Toast />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/habit/new" element={<HabitForm />} />
          <Route path="/habit/:id" element={<HabitDetail />} />
          <Route path="/habit/:id/edit" element={<HabitForm />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Nav />
      </div>
    </DataProvider>
  )
}

export default function App() {
  if (!isConfigured) {
    return (
      <div className="app">
        <div className="auth-hero">
          <div className="logo">🌊</div>
          <h1>HabitFlow</h1>
          <p>One step left before launch</p>
        </div>
        <div className="auth-form">
          <div className="card">
            <h3 style={{ marginBottom: 8 }}>Connect Supabase</h3>
            <p className="muted">
              Open <b>src/lib/supabase.js</b> and paste your Supabase project URL and anon key
              (Supabase dashboard → Project Settings → API). Then redeploy. Full steps are in SETUP_GUIDE.md.
            </p>
          </div>
        </div>
      </div>
    )
  }
  return (
    <AuthProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </AuthProvider>
  )
}
