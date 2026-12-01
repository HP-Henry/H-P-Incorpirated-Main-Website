import { useEffect, useMemo, useState } from 'react'
import { supabase } from './supabaseClient.js'

export default function PersonalEnhancements() {
  const [session, setSession] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [preferences, setPreferences] = useState({ theme: 'light', notifications: true, email_updates: false })
  const [savedScores, setSavedScores] = useState([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!supabase) return
    let alive = true

    async function load(nextSession) {
      setSession(nextSession)
      if (!nextSession?.user) return

      const [favResult, prefResult] = await Promise.all([
        supabase.from('favorite_products').select('slug').eq('user_id', nextSession.user.id).order('saved_at', { ascending: false }),
        supabase.from('account_preferences').select('theme,notifications,email_updates').eq('user_id', nextSession.user.id).maybeSingle(),
      ])
      if (!alive) return
      setFavorites((favResult.data || []).map((item) => item.slug))
      if (prefResult.data) setPreferences({
        theme: prefResult.data.theme || 'light',
        notifications: prefResult.data.notifications !== false,
        email_updates: Boolean(prefResult.data.email_updates),
      })
    }

    supabase.auth.getSession().then(({ data }) => load(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => load(nextSession))
    return () => { alive = false; listener.subscription.unsubscribe() }
  }, [])

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem('hp-saved-scores') || '[]')
      setSavedScores(Array.isArray(parsed) ? parsed : [])
    } catch { setSavedScores([]) }
  }, [])

  const favoriteCount = favorites.length

  async function savePreferences(next) {
    setPreferences(next)
    if (!session?.user || !supabase) return
    const { error } = await supabase.from('account_preferences').upsert({
      user_id: session.user.id,
      theme: next.theme,
      notifications: next.notifications,
      email_updates: next.email_updates,
    }, { onConflict: 'user_id' })
    setNotice(error ? 'Your preferences could not be saved.' : 'Preferences saved to your account.')
  }

  function saveQuickScore(score = 1) {
    const result = { id: `${Date.now()}`, label: 'H/P activity', score, date: new Date().toLocaleDateString() }
    const next = [result, ...savedScores].slice(0, 20)
    setSavedScores(next)
    localStorage.setItem('hp-saved-scores', JSON.stringify(next))
  }

  if (!session) return null

  return (
    <aside className="personal-enhancements" aria-label="Personal account enhancements">
      <div className="personal-enhancements-heading">
        <div><span className="eyebrow">Personal benefits</span><h2>Make H/P yours</h2></div><span className="personal-enhancement-count">{favoriteCount} saved</span>
      </div>
      <div className="personal-enhancement-grid">
        <section>
          <span className="enhancement-icon">★</span><h3>Saved products</h3>
          {favorites.length ? <ul>{favorites.map((slug) => <li key={slug}><a href={slug}>{slug.replace('.html', '').replaceAll('-', ' ')}</a></li>)}</ul> : <p>Save a product to build your personal H/P collection.</p>}
        </section>
        <section>
          <span class="enhancement-icon">◷</span><h3>Activity scores</h3>
          {savedScores.length ? <ol>{savedScores.slice(0, 5).map((item) => <li key={item.id}><strong>{item.score}</strong> · {item.date}</li>)}</ol> : <p>No saved scores yet.</p>}
          <button type="button" onClick={() => saveQuickScore(savedScores.length + 1)}>Save sample activity</button>
        </section>
        <section>
          <span className="enhancement-icon">⚙</span><h3>Account preferences</h3>
          <label>Color preference<select value={preferences.theme} onChange={(event) => savePreferences({ ...preferences, theme: event.target.value })}><option value="light">Light</option><option value="dark">Dark</option><option value="system">Match system</option></select></label>
          <label className="switch-row"><input type="checkbox" checked={preferences.notifications} onChange={(event) => savePreferences({ ...preferences, notifications: event.target.checked })}/><span>Workspace notifications</span></label>
          <label className="switch-row"><input type="checkbox" checked={preferences.email_updates} onChange={(event) => savePreferences({ ...preferences, email_updates: event.target.checked })}/><span>H/P email updates</span></label>
        </section>
      </div>
      {notice && <p className="personal-enhancement-notice" role="status">{notice}</p>}
    </aside>
  )
}
