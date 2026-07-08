import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { supabase } from '../lib/supabase'

export default function Friends() {
  const { user, profile } = useAuth()
  const { showToast } = useData()
  const [board, setBoard] = useState([])
  const [requests, setRequests] = useState([])
  const [feed, setFeed] = useState([])
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])

  const load = useCallback(async () => {
    const [{ data: lb }, { data: reqs }, { data: fd }] = await Promise.all([
      supabase.rpc('get_leaderboard'),
      supabase.from('friendships').select('*, requester:profiles!friendships_user_id_fkey(username, avatar)')
        .eq('friend_id', user.id).eq('status', 'pending'),
      supabase.rpc('get_friend_feed'),
    ])
    setBoard(lb || [])
    setRequests(reqs || [])
    setFeed(fd || [])
  }, [user.id])

  useEffect(() => { load() }, [load])

  const search = async () => {
    if (query.trim().length < 2) return
    const { data } = await supabase.from('profiles')
      .select('id, username, avatar, level')
      .ilike('username', `%${query.trim()}%`)
      .neq('id', user.id)
      .limit(8)
    setResults(data || [])
  }

  const sendRequest = async (friendId) => {
    const { error } = await supabase.from('friendships')
      .insert({ user_id: user.id, friend_id: friendId, status: 'pending' })
    if (error) showToast({ kind: 'error', text: error.message.includes('duplicate') ? 'Request already sent.' : error.message })
    else showToast({ kind: 'xp', text: 'Friend request sent' })
    setResults([]); setQuery('')
  }

  const respond = async (id, status) => {
    if (status === 'declined') await supabase.from('friendships').delete().eq('id', id)
    else await supabase.from('friendships').update({ status }).eq('id', id)
    load()
  }

  return (
    <div className="page stack">
      <h2>Friends & leaderboard</h2>

      <div className="card">
        <b style={{ fontSize: 14 }}>Add a friend</b>
        <div className="row" style={{ marginTop: 10 }}>
          <input style={{ flex: 1, border: '1.5px solid var(--line)', borderRadius: 12, padding: '11px 14px' }}
            value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by username"
            onKeyDown={(e) => e.key === 'Enter' && search()} />
          <button className="btn small" onClick={search}>Search</button>
        </div>
        {results.map((r) => (
          <div key={r.id} className="spread" style={{ marginTop: 10 }}>
            <span className="row"><span className="avatar" style={{ width: 30, height: 30, fontSize: 14 }}>{r.avatar || '🌊'}</span> {r.username} · Lv {r.level}</span>
            <button className="btn small ghost" onClick={() => sendRequest(r.id)}>Add</button>
          </div>
        ))}
      </div>

      {requests.length > 0 && (
        <div className="card">
          <b style={{ fontSize: 14 }}>Requests</b>
          {requests.map((r) => (
            <div key={r.id} className="spread" style={{ marginTop: 10 }}>
              <span>{r.requester?.avatar || '🌊'} {r.requester?.username}</span>
              <span className="row">
                <button className="btn small" onClick={() => respond(r.id, 'accepted')}>Accept</button>
                <button className="btn small ghost" onClick={() => respond(r.id, 'declined')}>Decline</button>
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="section-title">This week's leaderboard</div>
      <div className="card" style={{ padding: 6 }}>
        {board.length === 0 && <div className="empty" style={{ padding: 20 }}>Add friends to start competing.</div>}
        {board.map((p, i) => (
          <div key={p.user_id} className={`lb-row ${p.username === profile?.username ? 'me' : ''}`}>
            <span className="lb-rank">{['🥇', '🥈', '🥉'][i] || `#${i + 1}`}</span>
            <span className="avatar">{p.avatar || '🌊'}</span>
            <div style={{ flex: 1 }}>
              <b style={{ fontSize: 14 }}>{p.username}</b>
              <div className="muted">Level {p.level}</div>
            </div>
            <b style={{ color: 'var(--lagoon)' }}>{p.weekly_xp} XP</b>
          </div>
        ))}
      </div>

      {feed.length > 0 && (
        <>
          <div className="section-title">Friend activity</div>
          <div className="stack">
            {feed.map((f, i) => (
              <div key={i} className="card" style={{ padding: '12px 14px', fontSize: 14 }}>
                🔥 <b>{f.username}</b> checked in {f.checkin_count}× in the last 7 days
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
