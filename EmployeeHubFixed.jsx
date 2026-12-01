import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase, supabaseConfigured } from './supabaseClient.js'

const NAV = ['overview', 'tasks', 'messages', 'teams', 'code', 'files', 'updates']
const LABEL = { overview: 'Overview', tasks: 'Tasks', messages: 'Messages', teams: 'Teams', code: 'Code engine', files: 'Files', updates: 'Updates', admin: 'Admin' }
const LANGUAGES = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'JSON', 'Markdown', 'Python', 'Java', 'C', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'Dart', 'SQL', 'Bash', 'PowerShell', 'R', 'Lua', 'Perl', 'Scala', 'Haskell', 'Elixir', 'Erlang', 'Clojure', 'F#', 'Objective-C', 'Assembly', 'GraphQL', 'YAML', 'XML', 'SCSS', 'Sass', 'Vue', 'Svelte', 'JSX', 'TSX', 'Dockerfile', 'Makefile']

export default function EmployeeHub() {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profiles, setProfiles] = useState([])
  const [tasks, setTasks] = useState([])
  const [messages, setMessages] = useState([])
  const [teams, setTeams] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [projects, setProjects] = useState([])
  const [files, setFiles] = useState([])
  const [tab, setTab] = useState('overview')
  const [channel, setChannel] = useState('department')
  const [selectedTeam, setSelectedTeam] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [taskTitle, setTaskTitle] = useState('')
  const [messageText, setMessageText] = useState('')
  const [teamName, setTeamName] = useState('')
  const [projectName, setProjectName] = useState('Starter project')
  const [language, setLanguage] = useState('JavaScript')
  const [code, setCode] = useState('// H/P team project\nconsole.log("Hello, H/P!")')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(true)

  const isAdmin = profile?.role === 'admin'
  const canAccess = profile && ['employee', 'admin'].includes(profile.role)
  const coworkers = useMemo(() => profiles.filter((person) => person.department === profile?.department), [profiles, profile])
  const visibleMessages = useMemo(() => messages.filter((item) => {
    if (channel === 'everyone') return item.scope === 'everyone'
    if (channel === 'team') return item.scope === 'team' && item.team_id === selectedTeam
    return item.scope === 'department' && item.department === profile?.department
  }), [messages, channel, selectedTeam, profile])

  const loadWorkspace = useCallback(async (userId) => {
    if (!supabase || !userId) return
    setError('')
    const { data: current, error: profileError } = await supabase.from('profiles')
      .select('id,username,role,department,rank,barcode').eq('id', userId).single()
    if (profileError) {
      setError(`Could not load employee profile: ${profileError.message}. Check that the Supabase schema has been applied.`)
      setLoading(false)
      return
    }
    setProfile(current)
    if (!['employee', 'admin'].includes(current.role)) {
      setLoading(false)
      return
    }
    const results = await Promise.all([
      supabase.from('profiles').select('id,username,role,department,rank,barcode').order('username'),
      supabase.from('employee_tasks').select('*').order('created_at', { ascending: false }),
      supabase.from('work_messages').select('*').order('created_at', { ascending: true }).limit(200),
      supabase.from('work_teams').select('*').order('name'),
      supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(40),
      supabase.from('code_projects').select('*').order('updated_at', { ascending: false }),
      supabase.from('workspace_files').select('*').order('created_at', { ascending: false }).limit(60),
    ])
    const failed = results.find((result) => result.error)
    if (failed) setError(`Some workspace data could not load: ${failed.error.message}. Run the current supabase/schema.sql.`)
    setProfiles(results[0].data || [])
    setTasks(results[1].data || [])
    setMessages(results[2].data || [])
    setTeams(results[3].data || [])
    setAnnouncements(results[4].data || [])
    setProjects(results[5].data || [])
    setFiles(results[6].data || [])
    if (results[5].data?.length) {
      setProjectName(results[5].data[0].name)
      setLanguage(results[5].data[0].language || 'JavaScript')
      setCode(results[5].data[0].code || '')
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!supabase) { setLoading(false); return undefined }
    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      setSession(data.session)
      if (data.session?.user) loadWorkspace(data.session.user.id)
      else setLoading(false)
    })
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession(nextSession)
      setProfile(null)
      if (nextSession?.user) loadWorkspace(nextSession.user.id)
      else { setProfiles([]); setTasks([]); setMessages([]); setTeams([]); setLoading(false) }
    })
    return () => { mounted = false; authListener.subscription.unsubscribe() }
  }, [loadWorkspace])

  async function signIn(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (authError) setError(authError.message)
    setBusy(false)
  }

  async function signOut() { await supabase.auth.signOut() }

  async function addTask(event) {
    event.preventDefault()
    if (!taskTitle.trim()) return
    setBusy(true)
    const { error: insertError } = await supabase.from('employee_tasks').insert({
      title: taskTitle.trim(), description: '', department: profile.department,
      created_by: session.user.id,
    })
    if (insertError) setError(insertError.message)
    else { setTaskTitle(''); await loadWorkspace(session.user.id) }
    setBusy(false)
  }

  async function setTaskStatus(task, status) {
    const { error: updateError } = await supabase.from('employee_tasks').update({ status }).eq('id', task.id)
    if (updateError) setError(updateError.message)
    else await loadWorkspace(session.user.id)
  }

  async function sendMessage(event) {
    event.preventDefault()
    if (!messageText.trim()) return
    const payload = {
      sender_id: session.user.id,
      body: messageText.trim(),
      scope: channel === 'everyone' ? 'everyone' : channel === 'team' ? 'team' : 'department',
      department: channel === 'department' ? profile.department : null,
      team_id: channel === 'team' ? selectedTeam : null,
      recipient_id: null,
    }
    const { error: sendError } = await supabase.from('work_messages').insert(payload)
    if (sendError) setError(sendError.message)
    else { setMessageText(''); await loadWorkspace(session.user.id) }
  }

  async function createTeam(event) {
    event.preventDefault()
    const { error: createError } = await supabase.rpc('create_workspace_team', { p_name: teamName.trim(), p_description: '' })
    if (createError) setError(createError.message)
    else { setTeamName(''); await loadWorkspace(session.user.id) }
  }

  async function saveProject() {
    const existing = projects.find((project) => project.name === projectName)
    const values = { name: projectName || 'Team project', language, code, department: profile.department, owner_id: session.user.id }
    const result = existing
      ? await supabase.from('code_projects').update(values).eq('id', existing.id)
      : await supabase.from('code_projects').insert(values)
    if (result.error) setError(result.error.message)
    else await loadWorkspace(session.user.id)
  }

  async function uploadFile(event) {
    event.preventDefault()
    if (!file) return
    if (file.size > 20 * 1024 * 1024) { setError('Files must be 20 MB or smaller.'); return }
    setBusy(true)
    const path = `${session.user.id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, '_')}`
    const { error: uploadError } = await supabase.storage.from('workspace-files').upload(path, file)
    if (uploadError) { setError(uploadError.message); setBusy(false); return }
    const { error: recordError } = await supabase.from('workspace_files').insert({
      storage_path: path, file_name: file.name, mime_type: file.type || 'application/octet-stream',
      size_bytes: file.size, uploaded_by: session.user.id, scope: 'department', department: profile.department,
    })
    if (recordError) setError(recordError.message)
    else { setFile(null); await loadWorkspace(session.user.id) }
    setBusy(false)
  }

  async function downloadFile(item) {
    const { data, error: urlError } = await supabase.storage.from('workspace-files').createSignedUrl(item.storage_path, 60)
    if (urlError) setError(urlError.message)
    else window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
  }

  if (!supabaseConfigured) return <main className="hub-page"><section className="hub-card"><h1>Workspace setup required</h1><p>Set the Supabase project URL and publishable key in Vercel environment variables.</p><a href="index.html">Back to H/P</a></section></main>

  if (!session) return <main className="hub-page"><header className="hub-header"><a className="hub-brand" href="index.html">H/P Incorpirated <span>TEAM WORKSPACE</span></a></header><section className="hub-login hub-card"><div className="hub-kicker">EMPLOYEE ACCESS</div><h1>Your work, connected.</h1><p>Sign in with an employee account provisioned by an administrator.</p><form className="hub-form" onSubmit={signIn}><label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label><button className="hub-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>{error && <p className="hub-alert">{error}</p>}<a className="hub-back" href="index.html">← Main website</a></section></main>

  if (loading) return <main className="hub-page"><section className="hub-card">Loading workspace…</section></main>
  if (!canAccess) return <main className="hub-page"><section className="hub-card hub-denied"><h1>Employee workspace access is not enabled</h1><p>Personal accounts are separate. Ask an administrator to provision employee access.</p><a href="accounts.html">Personal accounts and careers</a><button className="hub-quiet-button" onClick={signOut}>Sign out</button></section></main>

  const openTasks = tasks.filter((task) => task.status !== 'done')
  return <main className="hub-page hub-dashboard">
    <header className="hub-header"><a className="hub-brand" href="index.html">H/P Incorpirated <span>TEAM WORKSPACE</span></a><div className="hub-user"><span className="hub-avatar">{profile.username?.[0]?.toUpperCase()}</span><span><strong>{profile.username}</strong><small>{isAdmin ? 'Administrator' : profile.department} · Rank {profile.rank || 1}</small></span><button className="hub-quiet-button" onClick={signOut}>Sign out</button></div></header>
    <section className="hub-welcome"><div><div className="hub-kicker">{profile.department || 'H/P OPERATIONS'}</div><h1>Welcome back, {profile.username}.</h1><p>Team communication, projects, shared resources and tasks.</p></div></section>
    {error && <p className="hub-alert" role="status">{error}</p>}
    <section className="hub-stats"><article><span>Open tasks</span><strong>{openTasks.length}</strong><small>Work moving forward</small></article><article><span>Completed</span><strong>{tasks.length - openTasks.length}</strong><small>Team progress</small></article><article><span>Colleagues</span><strong>{coworkers.length}</strong><small>{profile.department || 'Workspace'}</small></article><article><span>Teams</span><strong>{teams.length}</strong><small>Shared spaces</small></article></section>
    <nav className="hub-tabs" aria-label="Employee workspace">{[...NAV, ...(isAdmin ? ['admin'] : [])].map((item) => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{LABEL[item]}</button>)}</nav>
    {tab === 'overview' && <div className="hub-columns"><section className="hub-card"><div className="hub-kicker">YOUR NEXT STEPS</div><h2>Tasks</h2>{openTasks.slice(0,6).map((task) => <TaskItem key={task.id} task={task} onStatus={setTaskStatus} />)}{!openTasks.length && <p className="hub-empty">You’re all caught up.</p>}</section><section className="hub-card"><div className="hub-kicker">COMPANY PULSE</div><h2>Latest updates</h2>{announcements.slice(0,5).map((item) => <article className="hub-announcement-mini" key={item.id}><strong>{item.title}</strong><p>{item.body}</p></article>)}{!announcements.length && <p className="hub-empty">No updates posted.</p>}<a href="about.html">About H/P Incorpirated →</a></section></div>}
    {tab === 'tasks' && <div className="hub-columns"><section className="hub-card"><div className="hub-kicker">TASK TRACKING</div><h2>Add a task</h2><form className="hub-form" onSubmit={addTask}><label>Task title<input required maxLength="140" value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} /></label><button className="hub-button" disabled={busy}>Add task</button></form></section><section className="hub-card"><h2>Team task board</h2>{tasks.map((task) => <TaskItem key={task.id} task={task} onStatus={setTaskStatus} />)}</section></div>}
    {tab === 'messages' && <section className="hub-card"><div className="hub-section-head"><div><div className="hub-kicker">TEAM COMMUNICATION</div><h2>Messages</h2></div><button className="hub-refresh" onClick={() => loadWorkspace(session.user.id)}>Refresh</button></div><div className="chat-layout"><aside className="channel-list"><button className={channel === 'department' ? 'current' : ''} onClick={() => setChannel('department')}>▦ Department</button><button className={channel === 'everyone' ? 'current' : ''} onClick={() => setChannel('everyone')}>◉ Everyone</button>{teams.map((team) => <button key={team.id} className={channel === 'team' && selectedTeam === team.id ? 'current' : ''} onClick={() => { setChannel('team'); setSelectedTeam(team.id) }}>◇ {team.name}</button>)}</aside><div className="chat-main"><div className="chat-log" aria-live="polite">{visibleMessages.map((item) => <article key={item.id} className="chat-message"><strong>{profiles.find((person) => person.id === item.sender_id)?.username || 'Team member'}</strong><time>{new Date(item.created_at).toLocaleString()}</time><p>{item.body}</p></article>)}{!visibleMessages.length && <p className="hub-empty">No messages yet. Start the conversation.</p>}</div><form className="chat-send" onSubmit={sendMessage}><textarea rows="2" maxLength="4000" value={messageText} onChange={(event) => setMessageText(event.target.value)} placeholder="Write a message…"/><button className="hub-button">Send</button></form></div></div></section>}
    {tab === 'teams' && <div className="hub-columns"><section className="hub-card"><div className="hub-kicker">SHARED SPACES</div><h2>Teams</h2>{teams.map((team) => <button className="team-tile" key={team.id} onClick={() => { setSelectedTeam(team.id); setChannel('team'); setTab('messages') }}><strong>{team.name}</strong><span>{team.description || team.department}</span></button>)}{!teams.length && <p className="hub-empty">No teams yet.</p>}</section><section className="hub-card"><h2>Create a team</h2><form className="hub-form" onSubmit={createTeam}><label>Team name<input required maxLength="80" value={teamName} onChange={(event) => setTeamName(event.target.value)} /></label><button className="hub-button">Create team</button></form></section></div>}
    {tab === 'code' && <section className="hub-card code-panel"><div className="hub-kicker">BROWSER CODE STUDIO</div><h2>Team code engine</h2><p className="hub-helper">HTML, CSS and JavaScript preview runs sandboxed. Other language modes are for editing and shared storage.</p><div className="code-toolbar"><label>Project<input value={projectName} onChange={(event) => setProjectName(event.target.value)} /></label><label>Language<select value={language} onChange={(event) => setLanguage(event.target.value)}>{LANGUAGES.map((item) => <option key={item}>{item}</option>)}</select></label><button className="hub-button" onClick={saveProject}>Save project</button></div><textarea className="editor-area" spellCheck="false" value={code} onChange={(event) => setCode(event.target.value)} aria-label="Team project source code"/><div className="project-list">{projects.map((project) => <button key={project.id} onClick={() => { setProjectName(project.name); setLanguage(project.language); setCode(project.code) }}>{project.name}<small>{project.language}</small></button>)}</div></section>}
    {tab === 'files' && <div className="hub-columns"><section className="hub-card"><h2>Share a department file</h2><form className="hub-form" onSubmit={uploadFile}><label>File<input type="file" required onChange={(event) => setFile(event.target.files?.[0] || null)} /></label><small>Maximum 20 MB. Files are stored privately.</small><button className="hub-button" disabled={busy || !file}>Upload and share</button></form></section><section className="hub-card"><h2>Shared files</h2>{files.map((item) => <article className="file-row" key={item.id}><span>{item.file_name}</span><button className="hub-inline-button" onClick={() => downloadFile(item)}>Download</button></article>)}{!files.length && <p className="hub-empty">No shared files.</p>}</section></div>}
    {tab === 'updates' && <div className="hub-columns"><section className="hub-card"><h2>Company updates</h2>{announcements.map((item) => <article className="hub-announcement" key={item.id}><small>{item.department || 'Everyone'} · {new Date(item.created_at).toLocaleDateString()}</small><h3>{item.title}</h3><p>{item.body}</p></article>)}</section>{isAdmin && <AdminAnnouncements profile={profile} userId={session.user.id} onDone={() => loadWorkspace(session.user.id)} />}</div>}
    {tab === 'admin' && isAdmin && <AdminMembers profiles={profiles} />}
    <footer className="hub-footer"><span>H/P Incorpirated · Team workspace</span><a href="about.html">About H/P</a><a href="accounts.html">Personal accounts</a><a href="index.html">Main site</a></footer>
  </main>
}

function TaskItem({ task, onStatus }) {
  return <article className="hub-task"><div className="hub-task-main"><strong>{task.title}</strong><p>{task.description || 'Team task'}</p><small>{task.department || 'H/P'} · {task.due_date || 'No due date'}</small></div><label className="hub-status-label"><span className="sr-only">Task status</span><select aria-label={`Status for ${task.title}`} value={task.status} onChange={(event) => onStatus(task, event.target.value)}><option value="open">To do</option><option value="in_progress">In progress</option><option value="done">Done</option></select></label></article>
}

function AdminAnnouncements({ profile, userId, onDone }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    const { error: insertError } = await supabase.from('announcements').insert({ title: title.trim(), body: body.trim(), department: profile.department || null, created_by: userId })
    if (insertError) setError(insertError.message)
    else { setTitle(''); setBody(''); setError(''); onDone() }
  }
  return <section className="hub-card"><h2>Post an announcement</h2><form className="hub-form" onSubmit={submit}><label>Title<input required value={title} onChange={(event) => setTitle(event.target.value)} /></label><label>Message<textarea required rows="4" value={body} onChange={(event) => setBody(event.target.value)} /></label><button className="hub-button">Publish</button></form>{error && <p className="hub-alert">{error}</p>}</section>
}

function AdminMembers({ profiles }) {
  const [error, setError] = useState('')
  async function updateBarcode(person, barcode) {
    const { error: updateError } = await supabase.rpc('admin_update_member', { p_profile_id: person.id, p_rank: person.rank || 1, p_barcode: barcode, p_department: null, p_role: null })
    if (updateError) setError(updateError.message)
  }
  return <section className="hub-card"><div className="hub-kicker">ADMIN</div><h2>Employee directory and rank barcodes</h2>{profiles.filter((person) => person.role !== 'member').map((person) => <article className="admin-person" key={person.id}><div><strong>{person.username}</strong><small>{person.role} · {person.department || 'No department'} · Rank {person.rank || 1}</small></div><label className="barcode-edit">Barcode text<input defaultValue={person.barcode || `HP-${person.rank || 1}-${person.username}`} onBlur={(event) => updateBarcode(person, event.target.value)} /></label></article>)}{error && <p className="hub-alert">{error}</p>}</section>
}
