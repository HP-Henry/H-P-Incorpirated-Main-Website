import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase, supabaseConfigured } from './supabaseClient.js'

const STATUSES = [
  { value: 'open', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

function formatDate(value) {
  if (!value) return 'No due date'
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

export default function EmployeeHub() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profiles, setProfiles] = useState([])
  const [tasks, setTasks] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [tab, setTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [taskForm, setTaskForm] = useState({ title: '', description: '', assigned_to: '', due_date: '', priority: 'normal' })
  const [announcementForm, setAnnouncementForm] = useState({ title: '', body: '' })
  const [statusFilter, setStatusFilter] = useState('all')

  const isAdmin = profile?.role === 'admin'
  const canAccess = profile && ['employee', 'admin'].includes(profile.role)
  const teamProfiles = useMemo(() => profiles.filter((person) => person.department === profile?.department), [profiles, profile])
  const visibleTasks = useMemo(() => tasks.filter((task) => statusFilter === 'all' || task.status === statusFilter), [tasks, statusFilter])
  const openCount = tasks.filter((task) => task.status !== 'done').length
  const doneCount = tasks.filter((task) => task.status === 'done').length

  const loadWorkspace = useCallback(async (userId) => {
    if (!supabase || !userId) return
    setLoading(true)
    setError('')

    const { data: currentProfile, error: profileError } = await supabase
      .from('profiles')
      .select('id, username, role, department, created_at')
      .eq('id', userId)
      .single()

    if (profileError) {
      setError(`Could not load your profile: ${profileError.message}. Check that the database setup SQL has been run.`)
      setLoading(false)
      return
    }

    setProfile(currentProfile)
    if (!['employee', 'admin'].includes(currentProfile.role)) {
      setProfiles([])
      setTasks([])
      setAnnouncements([])
      setLoading(false)
      return
    }

    const [peopleResult, taskResult, announcementResult] = await Promise.all([
      supabase.from('profiles').select('id, username, role, department').order('username'),
      supabase.from('employee_tasks').select('id, title, description, status, priority, department, assigned_to, created_by, due_date, created_at').order('created_at', { ascending: false }),
      supabase.from('announcements').select('id, title, body, department, created_at').order('created_at', { ascending: false }).limit(50),
    ])

    const firstError = peopleResult.error || taskResult.error || announcementResult.error
    if (firstError) setError(`Some workspace data could not be loaded: ${firstError.message}`)
    setProfiles(peopleResult.data || [])
    setTasks(taskResult.data || [])
    setAnnouncements(announcementResult.data || [])
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!supabase) { setLoading(false); return undefined }
    let mounted = true

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return
      if (sessionError) setError(sessionError.message)
      setSession(data.session)
      if (data.session?.user) loadWorkspace(data.session.user.id)
      else setLoading(false)
    })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession(nextSession)
      setProfile(null)
      if (nextSession?.user) loadWorkspace(nextSession.user.id)
      else { setProfiles([]); setTasks([]); setAnnouncements([]); setLoading(false) }
    })

    return () => { mounted = false; authListener.subscription.unsubscribe() }
  }, [loadWorkspace])

  async function signIn(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (signInError) setError(`Sign-in failed: ${signInError.message}`)
    else setPassword('')
    setBusy(false)
  }

  async function resetPassword() {
    if (!email.trim()) { setError('Enter your email address first, then choose reset password.'); return }
    setBusy(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.href })
    setError(resetError ? `Password reset failed: ${resetError.message}` : 'If that email belongs to an account, password reset instructions have been sent.')
    setBusy(false)
  }

  async function signOut() {
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) setError(signOutError.message)
  }

  async function createTask(event) {
    event.preventDefault()
    if (!session?.user || !profile) return
    setBusy(true)
    setError('')
    const payload = {
      title: taskForm.title.trim(),
      description: taskForm.description.trim(),
      department: profile.department,
      assigned_to: taskForm.assigned_to || null,
      due_date: taskForm.due_date || null,
      priority: taskForm.priority,
      created_by: session.user.id,
    }
    const { error: insertError } = await supabase.from('employee_tasks').insert(payload)
    if (insertError) setError(`Task could not be added: ${insertError.message}`)
    else {
      setTaskForm({ title: '', description: '', assigned_to: '', due_date: '', priority: 'normal' })
      await loadWorkspace(session.user.id)
      setTab('tasks')
    }
    setBusy(false)
  }

  async function updateTaskStatus(task, status) {
    if (!session?.user) return
    setBusy(true)
    const { error: updateError } = await supabase.from('employee_tasks').update({ status }).eq('id', task.id)
    if (updateError) setError(`Task status could not be updated: ${updateError.message}`)
    else await loadWorkspace(session.user.id)
    setBusy(false)
  }

  async function publishAnnouncement(event) {
    event.preventDefault()
    if (!session?.user) return
    setBusy(true)
    const { error: insertError } = await supabase.from('announcements').insert({
      title: announcementForm.title.trim(),
      body: announcementForm.body.trim(),
      department: profile.department || null,
      created_by: session.user.id,
    })
    if (insertError) setError(`Announcement could not be published: ${insertError.message}`)
    else {
      setAnnouncementForm({ title: '', body: '' })
      await loadWorkspace(session.user.id)
    }
    setBusy(false)
  }

  if (!supabaseConfigured) return <main className="hub-page"><section className="hub-card"><h1>Workspace setup required</h1><p>Add the Supabase URL and publishable key as deployment environment variables, then rebuild the site.</p><a className="hub-link" href="index.html">Back to H/P Incorporated</a></section></main>

  if (!session) return (
    <main className="hub-page">
      <header className="hub-header"><a className="hub-brand" href="index.html">H/P Incorporated <span>TEAM WORKSPACE</span></a><span className="hub-secure">Supabase secured sign-in</span></header>
      <section className="hub-login hub-card">
        <div className="hub-kicker">EMPLOYEE ACCESS</div><h1>Your team, in sync.</h1>
        <p>Sign in with the employee account provisioned for your team. Public sign-up is disabled.</p>
        <form className="hub-form" onSubmit={signIn}>
          <label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          <button className="hub-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in to workspace'}</button>
          <button className="hub-text-button" type="button" onClick={resetPassword}>Forgot password?</button>
        </form>
        {error && <p className="hub-alert" role="status">{error}</p>}
        <a className="hub-back" href="index.html">← Back to the main website</a>
      </section>
      <p className="hub-footnote">Employee access is managed by H/P administrators.</p>
    </main>
  )

  if (loading) return <main className="hub-page"><section className="hub-card">Loading your workspace…</section></main>

  if (!canAccess) return (
    <main className="hub-page"><header className="hub-header"><a className="hub-brand" href="index.html">H/P Incorporated <span>TEAM WORKSPACE</span></a><button className="hub-quiet-button" onClick={signOut}>Sign out</button></header>
      <section className="hub-card hub-denied"><div className="hub-kicker">ACCOUNT ACCESS</div><h1>Employee access isn’t enabled</h1><p>Your account is signed in, but it does not have an employee or administrator role. Ask an H/P administrator to provision your access.</p>{error && <p className="hub-alert">{error}</p>}</section>
    </main>
  )

  return (
    <main className="hub-page hub-dashboard">
      <header className="hub-header"><a className="hub-brand" href="index.html">H/P Incorporated <span>TEAM WORKSPACE</span></a><div className="hub-user"><span className="hub-avatar">{profile.username?.slice(0, 1).toUpperCase()}</span><span><strong>{profile.username}</strong><small>{isAdmin ? 'Administrator' : profile.department}</small></span><button className="hub-quiet-button" onClick={signOut}>Sign out</button></div></header>
      <section className="hub-welcome"><div><div className="hub-kicker">{profile.department || 'H/P ADMINISTRATION'}</div><h1>Good to see you, {profile.username}.</h1><p>Your team workspace, tasks and updates in one place.</p></div><button className="hub-refresh" disabled={loading} onClick={() => loadWorkspace(session.user.id)}>↻ Refresh</button></section>
      {error && <p className="hub-alert" role="status">{error}</p>}
      <section className="hub-stats" aria-label="Team task summary"><article><span>Open tasks</span><strong>{openCount}</strong><small>Work still moving</small></article><article><span>Completed</span><strong>{doneCount}</strong><small>Nice progress</small></article><article><span>Team members</span><strong>{teamProfiles.length}</strong><small>{profile.department || 'All workspace teams'}</small></article><article><span>Updates</span><strong>{announcements.length}</strong><small>Recent announcements</small></article></section>
      <nav className="hub-tabs" aria-label="Workspace sections">{[['overview','Overview'],['tasks','Tasks'],['team','Team'],['announcements','Announcements']].map(([value,label]) => <button key={value} className={tab === value ? 'active' : ''} onClick={() => setTab(value)}>{label}</button>)}</nav>

      {tab === 'overview' && <div className="hub-columns"><section className="hub-card"><div className="hub-section-head"><div><div className="hub-kicker">YOUR NEXT STEPS</div><h2>Tasks to move forward</h2></div><button className="hub-inline-button" onClick={() => setTab('tasks')}>View all →</button></div>{tasks.filter((task) => task.status !== 'done').slice(0,5).map((task) => <TaskRow key={task.id} task={task} profiles={profiles} onStatus={updateTaskStatus} busy={busy} />)}{openCount === 0 && <p className="hub-empty">You’re all caught up. Enjoy the breathing room.</p>}</section><section className="hub-card"><div className="hub-kicker">LATEST FROM THE TEAM</div><h2>Announcements</h2>{announcements.slice(0,4).map((item) => <article className="hub-announcement-mini" key={item.id}><strong>{item.title}</strong><p>{item.body}</p><small>{item.department || 'All teams'} · {new Date(item.created_at).toLocaleDateString()}</small></article>)}{announcements.length === 0 && <p className="hub-empty">No announcements yet.</p>}</section></div>}

      {tab === 'tasks' && <div className="hub-columns hub-tasks-view"><section className="hub-card"><div className="hub-kicker">TEAM PLANNING</div><h2>Create a task</h2><form className="hub-form" onSubmit={createTask}><label>Task title<input required maxLength="140" value={taskForm.title} onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })} placeholder="What needs to get done?" /></label><label>Details<textarea rows="3" maxLength="2000" value={taskForm.description} onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })} placeholder="Add context, links or acceptance notes" /></label><div className="hub-form-row"><label>Assign to<select value={taskForm.assigned_to} onChange={(event) => setTaskForm({ ...taskForm, assigned_to: event.target.value })}><option value="">Unassigned</option>{teamProfiles.map((person) => <option key={person.id} value={person.id}>{person.username}</option>)}</select></label><label>Due date<input type="date" value={taskForm.due_date} onChange={(event) => setTaskForm({ ...taskForm, due_date: event.target.value })} /></label></div><label>Priority<select value={taskForm.priority} onChange={(event) => setTaskForm({ ...taskForm, priority: event.target.value })}><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option></select></label><button className="hub-button" disabled={busy}>＋ Add task</button></form></section><section className="hub-card"><div className="hub-section-head"><div><div className="hub-kicker">SHARED WORK</div><h2>Task board</h2></div><select className="hub-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">All tasks</option>{STATUSES.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></div>{visibleTasks.map((task) => <TaskRow key={task.id} task={task} profiles={profiles} onStatus={updateTaskStatus} busy={busy} />)}{visibleTasks.length === 0 && <p className="hub-empty">No tasks match this view.</p>}</section></div>}

      {tab === 'team' && <section className="hub-card"><div className="hub-kicker">PEOPLE & DEPARTMENTS</div><h2>Your team</h2><div className="hub-team-grid">{teamProfiles.map((person) => <article className="hub-person" key={person.id}><span className="hub-avatar hub-person-avatar">{person.username?.slice(0,1).toUpperCase()}</span><div><strong>{person.username}</strong><span>{person.role === 'admin' ? 'Administrator' : 'Team member'}</span><small>{person.department || 'No department'}</small></div>{person.id === profile.id && <em>You</em>}</article>)}</div>{teamProfiles.length === 0 && <p className="hub-empty">No profiles are assigned to this department yet.</p>}</section>}

      {tab === 'announcements' && <div className="hub-columns"><section className="hub-card"><div className="hub-kicker">TEAM UPDATES</div><h2>Announcements</h2>{announcements.map((item) => <article className="hub-announcement" key={item.id}><div className="hub-announcement-meta">{item.department || 'All teams'} <span>·</span> {new Date(item.created_at).toLocaleString()}</div><h3>{item.title}</h3><p>{item.body}</p></article>)}{announcements.length === 0 && <p className="hub-empty">There are no announcements yet.</p>}</section>{isAdmin && <section className="hub-card"><div className="hub-kicker">ADMINISTRATION</div><h2>Post an update</h2><form className="hub-form" onSubmit={publishAnnouncement}><label>Title<input required maxLength="140" value={announcementForm.title} onChange={(event) => setAnnouncementForm({ ...announcementForm, title: event.target.value })} /></label><label>Announcement<textarea required rows="6" maxLength="4000" value={announcementForm.body} onChange={(event) => setAnnouncementForm({ ...announcementForm, body: event.target.value })} /></label><button className="hub-button" disabled={busy}>Publish announcement</button></form><p className="hub-helper">Only administrators can publish team updates. RLS enforces this in the database.</p></section>}</div>}
      <footer className="hub-footer"><span>H/P Incorporated · Team workspace</span><a href="index.html">Return to main site</a></footer>
    </main>
  )
}

function TaskRow({ task, profiles, onStatus, busy }) {
  const assignee = profiles.find((person) => person.id === task.assigned_to)
  const statusLabel = STATUSES.find((status) => status.value === task.status)?.label || task.status
  return <article className={`hub-task priority-${task.priority || 'normal'}`}><div className="hub-task-main"><div className="hub-task-title"><strong>{task.title}</strong><span className={`hub-priority ${task.priority || 'normal'}`}>{task.priority || 'normal'}</span></div>{task.description && <p>{task.description}</p>}<small>{assignee ? `Assigned to ${assignee.username}` : 'Unassigned'} · Due {formatDate(task.due_date)}</small></div><label className="hub-status-label"><span className="sr-only">Task status</span><select aria-label={`Status for ${task.title}`} disabled={busy} value={task.status} onChange={(event) => onStatus(task, event.target.value)}>{STATUSES.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></label><span className={`hub-status-dot ${task.status}`} title={statusLabel} />
  </article>
}
