import { useEffect, useMemo, useState } from 'react'
import './style.css'

const serviceTabs = (overview, capabilities, audience, workflow, explore) => [
  { label: 'Overview', title: 'A clearer way to get started', body: overview, points: ['A focused destination with a clear purpose', 'Designed to be approachable for new visitors', 'Useful whether you are exploring or returning'] },
  { label: 'Capabilities', title: 'What you can explore', body: capabilities, points: ['Purpose-built tools and content for this service', 'An interface designed to keep the experience easy to follow', 'Options to explore at your own pace'] },
  { label: 'Who it helps', title: 'Made for different ways of working', body: audience, points: ['Individuals building confidence and momentum', 'Teams looking for a shared starting point', 'Curious visitors who want to explore something new'] },
  { label: 'Getting started', title: 'Start with a simple first step', body: workflow, points: ['Open the service using the button below', 'Explore the main tools and available sections', 'Choose a small task or topic to begin'] },
  { label: 'Explore service', title: 'Continue to the service', body: explore, points: ['Visit the service directly', 'Review its current features and experience', 'Return here anytime to browse the H/P portfolio'] },
]
const products = [
  { slug: 'type.html', title: 'H/Type', category: 'Productivity', description: 'Create, edit, and organize documents with thoughtful writing tools, reusable templates, and a focused workspace.', url: 'https://type-hp.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/452ye6sg4/IMG_2196.jpeg', detail: 'H/Type brings writing, editing, and document organization into a thoughtful workspace. Develop early notes into polished documents, reuse templates for recurring work, and keep important material easy to find.', sections: serviceTabs('H/Type is a focused writing and document workspace for turning rough ideas into clear, well-organized work. It supports the full journey from first notes to a finished document.', 'Explore writing, editing, reusable document structures, and practical organization. Templates help establish a consistent starting point, while a focused layout keeps attention on the content.', 'Writers, students, project teams, and anyone who needs a reliable place to develop and maintain documents can use H/Type as a starting point for their work.', 'Begin with a new idea or existing document. Draft the important points, shape them into sections, and use a suitable template when you want a repeatable structure.', 'Visit H/Type to explore its current writing tools, document experience, and available templates.') },
  { slug: 'chart.html', title: 'H-Chart', category: 'Analytics', description: 'Turn data into interactive charts, useful insights, and exportable reports for your next decision.', url: 'https://h-chart-vercel.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/ai-1792698256651/IMG_2191.jpeg', detail: 'H-Chart makes data easier to explore and explain. Build clear visualizations, compare metrics, and share analytical reports in a streamlined interface.', sections: serviceTabs('H-Chart is an analytics destination for turning information into visuals that are easier to interpret. Use it to move from a collection of values toward a clearer view of patterns and comparisons.', 'Explore chart-based views, compare measures, identify notable changes, and prepare reports that make important findings easier to communicate.', 'Analysts, students, teams, and decision-makers can use visual summaries to make complex information more accessible to colleagues and collaborators.', 'Open a dataset or begin with a question you want to answer. Choose meaningful measures, compare the results, then shape the most useful findings into a report.', 'Visit H-Chart to see its available visualizations, analysis tools, and reporting options.') },
  { slug: 'games.html', title: 'HP Games', category: 'Entertainment', description: 'Discover quick, engaging web games for a little fun between tasks or a longer play session.', url: 'https://hpgames-lemon.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/4572wkbpc/IMG_2811.jpeg', detail: 'HP Games is a collection of accessible browser-based entertainment made for casual breaks, friendly challenges, and playful moments.', sections: serviceTabs('HP Games brings browser-based play together in one easy-to-browse destination. Find a quick activity for a short break or settle in for a longer session.', 'Discover a selection of lightweight games, approachable controls, and playful challenges. The collection is designed to make it easy to find something enjoyable without a complicated setup.', 'Casual players, families, and friends looking for accessible entertainment can explore games at their own pace and choose experiences that suit the moment.', 'Open the games collection, choose a title that catches your eye, and follow its on-screen instructions. Try another game whenever you are ready for a new challenge.', 'Visit HP Games to browse the current collection and start playing.') },
  { slug: 'eva.html', title: 'Eva', category: 'AI assistant', description: 'A digital assistant for answering questions, organizing tasks, and helping you move through your day.', url: 'https://evahp.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/1788172590333/IMG_1977.jpeg', detail: 'Eva is designed to make everyday digital tasks feel simpler. Ask questions, get help with planning, and explore a more streamlined assistant experience.', sections: serviceTabs('Eva is a digital assistant designed to help with everyday questions, planning, and task organization. It offers a conversational way to think through what needs attention next.', 'Use the assistant to explore questions, organize ideas, outline tasks, and make plans easier to approach. Clear prompts and follow-up questions can help refine the support you need.', 'People organizing a busy day, exploring an idea, or looking for a useful starting point can use Eva to bring structure to their next step.', 'Describe the task or question you have in mind. Add context when it helps, review the response, and refine your request to make the result more useful.', 'Visit Eva to explore its current assistant features and interaction experience.') },
  { slug: 'stream.html', title: 'H-Stream', category: 'Media', description: 'Enjoy video and audio content in a dedicated, easy-to-use media experience.', url: 'https://h-stream-nine.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/1792966633969/IMG_2819.jpeg', detail: 'H-Stream brings media playback into a clean, focused destination. Find a comfortable way to enjoy video and audio content across your day.', sections: serviceTabs('H-Stream is a dedicated place to enjoy video and audio content in a straightforward media experience. Its focused presentation keeps attention on what you choose to watch or hear.', 'Explore media playback, browse available content, and settle into a viewing or listening session. The experience is intended to make discovery and playback feel direct.', 'Viewers and listeners looking for a dedicated destination for media can use H-Stream for a more focused break or a longer entertainment session.', 'Open H-Stream, browse the available media, and select something to play. Use the service controls to shape a comfortable viewing or listening experience.', 'Visit H-Stream to discover the current media experience and available content.') },
  { slug: 'hex.html', title: 'Hex Realms', category: 'Games & worlds', description: 'Explore imaginative realms, maps, and interactive fantasy environments.', url: 'https://hexrealms.vercel.app/', logo: '', hex: true, detail: 'Hex Realms is an invitation to explore. Discover imaginative worlds, fantasy environments, maps, and interactive spaces built around curiosity and adventure.', sections: serviceTabs('Hex Realms invites visitors into imaginative fantasy environments where exploration and discovery shape the experience. Follow a path through unusual settings and uncover details along the way.', 'Explore fantasy maps, distinct realms, interactive environments, and places designed to reward curiosity. Each space offers a different atmosphere and a new reason to look closer.', 'World-builders, fantasy fans, map explorers, and curious visitors can enjoy Hex Realms as an imaginative space for discovery and adventure.', 'Enter a realm and take time to explore its environment. Follow points of interest, examine the map, and let curiosity guide where you go next.', 'Visit Hex Realms to step into its worlds and explore the experience directly.') },
  { slug: 'maths.html', title: 'H-Maths', category: 'Education', description: 'Work through equations, plot functions, and explore practical mathematical tools.', url: 'https://h-maths.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/452ye6sg4/IMG_2187.jpeg', detail: 'H-Maths supports learning and problem solving with tools for equations, functions, and mathematical exploration.', sections: serviceTabs('H-Maths is a practical destination for working through mathematical questions and exploring how ideas behave. It brings useful learning tools together for hands-on problem solving.', 'Explore equations, plot functions, test values, and use interactive mathematical tools to examine relationships and check your reasoning.', 'Learners, teachers, and anyone curious about mathematics can use these tools to explore concepts, practice methods, and build understanding through experimentation.', 'Start with a question or function. Enter the values you want to investigate, examine the result or graph, and adjust your approach as you learn more.', 'Visit H-Maths to explore its current mathematical tools and learning features.') },
  { slug: 'notion-guide.html', title: 'Notion.guide', category: 'Learning', description: 'Learn Notion with step-by-step guidance, practical tips, and pre-built layout inspiration.', url: 'https://notionguide.vercel.app/', logo: '', notion: true, detail: 'Notion.guide helps you get more from Notion through approachable tutorials, useful tips, and layout ideas you can adapt to your own workflow.', sections: serviceTabs('Notion.guide is a learning resource for people who want to understand Notion and make it work for their own routines. Clear guidance helps turn a blank workspace into a useful one.', 'Explore step-by-step tutorials, practical tips, workflow examples, and pre-built layout inspiration. Guidance covers ways to structure information and make workspaces easier to navigate.', 'New Notion users, experienced organizers, students, and teams can find ideas to improve how they capture notes, plan projects, and manage information.', 'Choose a guide that matches your goal, follow its steps, and adapt the ideas to your own workflow. Start simple, then add structure as your needs grow.', 'Visit Notion.guide to browse its tutorials, tips, and layout inspiration.') },
  { slug: 'notion-playground.html', title: 'Notion.Playground', category: 'Interactive learning', description: 'Learn Notion by trying its features in an interactive, simulated workspace.', url: 'https://notionplayground.vercel.app/', logo: 'https://uploads.onecompiler.io/44vve7ux2/45aj3w4k6/IMG_1749.jpeg', detail: 'Notion.Playground offers a hands-on way to learn the Notion app in a simulated environment. Explore familiar workspace patterns, try interactive learning activities, and build confidence before applying what you learn to your own setup.', sections: serviceTabs('Notion.Playground is an interactive learning experience that helps make Notion easier to understand through guided exploration in a simulated workspace.', 'Explore simulated pages and workspace features, practice common actions, and learn how Notion concepts fit together through hands-on activities.', 'New Notion users, students, curious learners, and anyone who prefers learning by doing can use the Playground to get comfortable with the app.', 'Open the Playground, choose an activity, and follow the guided steps in the simulated environment. Experiment freely and repeat activities as you build confidence.', 'Visit Notion.Playground to explore its interactive Notion learning experience.') },
    { slug: 'snake.html', title: 'Snakey Snake', category: 'Games', description: 'Play a classic snake-style game: guide the snake, collect food, and see how long you can grow.', url: 'https://lc1jwi.mimo.run/index.html', logo: '', snake: true, detail: 'Snakey Snake brings the familiar arcade challenge of steering a growing snake through a simple, engaging game. Collect food, avoid collisions, and aim to beat your best run.', sections: serviceTabs('Snakey Snake is a playful take on the classic snake game. Guide the snake around the play area, collect food, and keep moving as the challenge grows with every bite.', 'Enjoy straightforward arcade gameplay built around steering, timing, collecting food, and avoiding collisions. The simple premise makes it easy to begin while each longer run adds a fresh challenge.', 'Fans of classic arcade games, quick challenges, and easy-to-learn gameplay can enjoy Snakey Snake for a short break or repeated attempts at a new high score.', 'Open the game and follow its on-screen controls. Steer toward food, plan turns ahead, and leave enough space to keep the snake moving safely.', 'Visit Snakey Snake to start a game and take on the classic growing-snake challenge.') },
]

const catalogCategories = [
  { title: 'Work & productivity', description: 'Focused tools for writing, organizing, and getting work done.', slugs: ['type.html'] },
  { title: 'Data & analytics', description: 'Make information easier to explore, understand, and share.', slugs: ['chart.html'] },
  { title: 'Learning & education', description: 'Build skills through practical tools and guided, interactive learning.', slugs: ['maths.html', 'notion-guide.html', 'notion-playground.html'] },
  { title: 'AI & assistance', description: 'A conversational starting point for questions, ideas, and everyday plans.', slugs: ['eva.html'] },
  { title: 'Entertainment & play', description: 'Explore media, imaginative worlds, and games for a break or a challenge.', slugs: ['games.html', 'stream.html', 'hex.html', 'snake.html'] },
]

const themes = [
  ['theme-hp-modern', 'H/P Modern'], ['theme-hp-original', 'H/P Original'], ['theme-dark-mode', 'Dark Mode'], ['theme-emerald', 'Emerald Forest'], ['theme-sunset', 'Sunset Glow'], ['theme-cyberpunk', 'Cyberpunk Neon'], ['theme-royal', 'Royal Purple'], ['theme-ocean', 'Ocean Breeze'], ['theme-coffee', 'Coffee Shop'], ['theme-cherry', 'Cherry Blossom'], ['theme-monochrome', 'Monochrome Clean'], ['theme-mint', 'Fresh Mint'], ['theme-lavender', 'Lavender Dream'], ['theme-autumn', 'Autumn Gold'], ['theme-arctic', 'Arctic Ice'], ['theme-matrix', 'Matrix Code'], ['theme-peach', 'Peach Sorbet'], ['theme-steel', 'Industrial Steel'], ['theme-galaxy', 'Deep Galaxy'], ['theme-coral', 'Coral Reef'], ['theme-retro', 'Retro 80s'],
]
const departments = [
  { id: 'Web Development', icon: '⌘', mark: 'WEB', description: 'Build and improve the H/P digital experience.' },
  { id: 'PR', icon: '✳', mark: 'PR', description: 'Shape communications and connect with our community.' },
  { id: 'Debugging', icon: '⌕', mark: 'QA', description: 'Find issues and help make products more reliable.' },
  { id: 'Databases', icon: '▤', mark: 'DATA', description: 'Organize information and support dependable data systems.' },
  { id: 'Network', icon: '◎', mark: 'NET', description: 'Support connectivity and digital infrastructure.' },
  { id: 'Big Bang Challenge', icon: '✦', mark: 'BBC', description: 'Explore ambitious ideas and cross-team challenges.' },
]
const readStore = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}
const makeChallenge = () => {
  const a = Math.floor(Math.random() * 8) + 2
  const b = Math.floor(Math.random() * 8) + 1
  return { question: `${a} + ${b}`, answer: String(a + b) }
}
const initialAccounts = [{ username: 'admin', password: 'admin123', role: 'admin', department: 'Network', createdAt: 'Administrator account', rank: 10, xp: 10000, level: 11, levelXp: 4885, nextLevelXp: 5120, activityCount: 100, achievements: Array.from({ length: 100 }, (_, index) => index + 1), supervisor: '', maxAwardRank: 10, delegatedMaxRank: 10 }]
const defaultAchievements = Array.from({ length: 100 }, (_, index) => ({ id: index + 1, title: ['First Steps', 'Team Contributor', 'Project Builder', 'Curious Explorer', 'Steady Progress'][index % 5] + ` ${Math.floor(index / 5) + 1}`, description: `Complete activity ${index + 1} to earn this achievement.`, xp: 10 + Math.floor(index / 10) * 5, image: '' }))
const rankName = (rank) => [
  'Associate / Coordinator / Junior Staff',
  'Senior Specialist / Senior Associate',
  'Supervisor / Team Lead',
  'Manager',
  'Director',
  'Vice President (VP)',
  'Senior Vice President (SVP)',
  'Executive Vice President (EVP) / President',
  'C-Suite Executive',
  'Board of Directors / Chairperson',
][Math.max(0, Math.min(9, rank - 1))]
function RankBadge({ rank = 1 }) {
  const bars = Array.from({ length: 12 }, (_, index) => ((rank * 7 + index * 11) % 3) + 1)
  return <span className="rank-badge" title={`${rankName(rank)} · Rank ${rank}`}><span className="rank-barcode" aria-hidden="true">{bars.map((width, index) => <i key={index} style={{ width: `${width}px` }} />)}</span><strong>RANK {rank}</strong><small>{rankName(rank)}</small></span>
}

function ServiceLogo({ item }) {
  if (item.logo) return <img className="service-logo" src={item.logo} alt={`${item.title} logo`} />
  if (item.snake) return <span className="snake-logo" aria-label="Snakey Snake logo">🐍</span>
  if (item.hex) return <svg className="hex-logo" viewBox="0 0 100 100" role="img" aria-label="Hex Realms rook logo"><path d="M18 14h64v72H18M18 14v72" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M36 69h28v7H36zm3-4h22l-3-8H42zm4-10h14V37h-4v-8h-5v8h-5zM36 77h28v4H36z" fill="currentColor"/><path d="M37 36h7v5h-7zm19 0h7v5h-7z" fill="currentColor"/></svg>
  if (item.notion) return <span className="notion-logo" aria-label={`${item.title} logo`}>N</span>
  return <span className="service-monogram" aria-hidden="true">H</span>
}
function EmployeeLogo() {
  return <img className="employee-logo" src="https://uploads.onecompiler.io/44vve7ux2/ai-1795883651389/IMG_2953.jpeg" alt="H/P Incorporated employee logo" />
}
function ProductDirectory({ products, detailed = false }) {
  return <div className="catalog-groups">{catalogCategories.map((category) => {
    const items = category.slugs.map((slug) => products.find((item) => item.slug === slug)).filter(Boolean)
    return <section className="catalog-group" key={category.title}>
      <div className="catalog-heading"><div><span className="eyebrow">H/P portfolio</span><h2>{category.title}</h2></div><p>{category.description}</p></div>
      <div className="service-grid">{items.map((item) => <a className="service-card" href={item.slug} key={item.slug}>
        <div className="card-top"><ServiceLogo item={item} /><span className="card-arrow" aria-hidden="true">↗</span></div>
        <span className="card-category">{item.category}</span><h3>{item.title}</h3>
        <p>{detailed ? item.detail : item.description}</p><span className="card-link">{detailed ? 'View service details' : 'Explore product'} <span aria-hidden="true">→</span></span>
      </a>)}</div>
    </section>
  })}</div>
}
function PanelHeading({ eyebrow, title, children }) {
  return <div className="portal-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{children && <p>{children}</p>}</div>
}

function App() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html'
  const product = products.find((item) => item.slug === currentPath)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('hp-theme')
    return themes.some(([value]) => value === saved) ? saved : 'theme-hp-modern'
  })
  const [section, setSection] = useState('home')
  const [productTab, setProductTab] = useState(0)
  const [accounts, setAccounts] = useState(() => {
    const savedAccounts = readStore('hp-accounts', initialAccounts)
    return savedAccounts.map((account) => account.username === 'admin' ? { ...account, rank: 10, xp: 10000, level: 11, levelXp: 4885, nextLevelXp: 5120, activityCount: 100, achievements: defaultAchievements.map((achievement) => achievement.id), maxAwardRank: 10, delegatedMaxRank: 10 } : account)
  })
  const [currentUser, setCurrentUser] = useState(() => readStore('hp-session', null))
  const [messages, setMessages] = useState(() => readStore('hp-messages', []))
  const [promotions, setPromotions] = useState(() => readStore('hp-promotions', []))
  const [achievementCatalog, setAchievementCatalog] = useState(() => readStore('hp-achievements', defaultAchievements))
  const [notifications, setNotifications] = useState(() => readStore('hp-notifications', []))
  const [accountSearch, setAccountSearch] = useState('')
  const [achievementDraft, setAchievementDraft] = useState({ id: '', title: '', description: '', xp: 10, image: '' })
  const [accountTab, setAccountTab] = useState('profile')
  const [bonusCounter, setBonusCounter] = useState(0)
  const [promotionMaxRank, setPromotionMaxRank] = useState(10)
  const [projects, setProjects] = useState(() => readStore('hp-projects', [{ id: 'main', name: 'Main project', language: 'JavaScript', code: '// Welcome to the H/P team code space.\n// Choose your department and start collaborating.\n\nfunction hello() {\n  return "Hello, H/P team!"\n}\n' }]))
  const [activeProject, setActiveProject] = useState('main')
  const [authMode, setAuthMode] = useState('login')
  const [challenge, setChallenge] = useState(makeChallenge)
  const [notice, setNotice] = useState('')
  const [chatTarget, setChatTarget] = useState('department')
  const [employeePanel, setEmployeePanel] = useState('team')
  const [selectedAccount, setSelectedAccount] = useState('')
  const [newProjectName, setNewProjectName] = useState('')
  const [projectNameDraft, setProjectNameDraft] = useState('')
  const [signup, setSignup] = useState({ username: '', password: '', confirm: '', bot: '' })
  const [login, setLogin] = useState({ username: '', password: '', department: '' })
  const [employeeForm, setEmployeeForm] = useState({ username: '', password: '', department: 'Web Development', supervisor: 'admin' })
  const [chatText, setChatText] = useState('')
  const [codeText, setCodeText] = useState('')

  useEffect(() => { document.body.className = theme; localStorage.setItem('hp-theme', theme) }, [theme])
  useEffect(() => {
    document.title = product ? `${product.title} | H/P Incorporated` : 'H/P Incorporated | Digital products for everyone'
  }, [product])
  useEffect(() => { localStorage.setItem('hp-accounts', JSON.stringify(accounts)) }, [accounts])
  useEffect(() => { localStorage.setItem('hp-session', JSON.stringify(currentUser)) }, [currentUser])
  useEffect(() => { localStorage.setItem('hp-messages', JSON.stringify(messages)) }, [messages])
  useEffect(() => { localStorage.setItem('hp-projects', JSON.stringify(projects)) }, [projects])
  useEffect(() => { localStorage.setItem('hp-promotions', JSON.stringify(promotions)) }, [promotions])
  useEffect(() => { localStorage.setItem('hp-achievements', JSON.stringify(achievementCatalog)) }, [achievementCatalog])
  useEffect(() => { localStorage.setItem('hp-notifications', JSON.stringify(notifications)) }, [notifications])

  const activeMembers = useMemo(() => accounts.filter((account) => account.role === 'employee' && account.department === currentUser?.department), [accounts, currentUser])
  const activeProjectData = projects.find((project) => project.id === activeProject)
  const currentCode = activeProjectData?.code || ''
  const isAdmin = currentUser?.role === 'admin'
  const currentRank = accounts.find((account) => account.username === currentUser?.username)?.rank || 1
  const directReports = accounts.filter((account) => account.supervisor === currentUser?.username && account.role === 'employee')
  const codeLanguages = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'Dart', 'HTML', 'CSS', 'SQL', 'Bash', 'R', 'Lua']

  function recordProgress(username = currentUser?.username) {
    if (!username) return
    setAccounts((old) => old.map((account) => {
      if (account.username !== username) return account
      const activityCount = (account.activityCount || 0) + 1
      const earned = achievementCatalog[activityCount - 1]
      const xp = (account.xp || 0) + (earned?.xp || 0)
      let level = account.level || 1
      let levelXp = (account.levelXp || 0) + (earned?.xp || 0)
      let nextLevelXp = account.nextLevelXp || 5
      while (levelXp >= nextLevelXp) { levelXp -= nextLevelXp; level += 1; nextLevelXp *= 2 }
      const earnedIds = earned ? [...new Set([...(account.achievements || []), earned.id])] : (account.achievements || [])
      return { ...account, activityCount, xp, level, levelXp, nextLevelXp, achievements: earnedIds }
    }))
  }
  function createPromotionRequest(event) {
    event.preventDefault()
    const account = accounts.find((entry) => entry.username === currentUser?.username)
    const requestedRank = Number(event.currentTarget.elements.requestedRank.value)
    const reason = event.currentTarget.elements.reason.value.trim()
    if (!account || !reason || requestedRank <= (account.rank || 1)) return setNotice('Choose a higher rank and explain the request.')
    const superior = account.supervisor || 'admin'
    const id = `${Date.now()}-${Math.random()}`
    setPromotions((old) => [...old, { id, username: account.username, currentRank: account.rank || 1, requestedRank, reason, superior, finalReviewer: '', status: 'pending-superior', createdAt: new Date().toLocaleDateString() }])
    recordProgress(account.username)
    setNotice(`Your request was sent to ${superior}.`)
    event.currentTarget.reset()
  }
  function reviewPromotion(id, action) {
    const request = promotions.find((entry) => entry.id === id)
    if (!request) return
    if (action === 'cancel') {
      setPromotions((old) => old.map((entry) => entry.id === id ? { ...entry, status: 'cancelled', reviewedBy: currentUser.username } : entry))
      setNotice('The promotion request was cancelled.')
      return
    }
    if (request.status === 'pending-superior') {
      const superiorAccount = accounts.find((entry) => entry.username === request.superior)
      const finalReviewer = superiorAccount?.supervisor || 'admin'
      setPromotions((old) => old.map((entry) => entry.id === id ? { ...entry, status: 'pending-final', reviewedBy: currentUser.username, finalReviewer } : entry))
      setNotice(`Request forwarded to ${finalReviewer} for final review.`)
      return
    }
    const requester = accounts.find((account) => account.username === request.username)
    const approvedRank = Math.max(request.currentRank + 1, Math.min(request.requestedRank, Number(promotionMaxRank), requester?.maxAwardRank || 10))
    setAccounts((old) => old.map((account) => account.username === request.username ? { ...account, rank: approvedRank } : account))
    setPromotions((old) => old.map((entry) => entry.id === id ? { ...entry, status: 'approved', approvedRank, finalReviewedBy: currentUser.username } : entry))
    recordProgress(request.username)
    setNotice(`${request.username} advanced to rank ${approvedRank}.`)
  }

  function grantAchievement(username, achievementId) {
    const achievement = achievementCatalog.find((item) => item.id === Number(achievementId))
    const recipient = accounts.find((account) => account.username === username)
    if (!achievement || !recipient || (recipient.achievements || []).includes(achievement.id)) return setNotice('Choose an achievement the employee has not earned yet.')
    setAccounts((old) => old.map((account) => {
      if (account.username !== username) return account
      let xp = (account.xp || 0) + achievement.xp
      let level = account.level || 1
      let levelXp = account.levelXp || 0
      let nextLevelXp = account.nextLevelXp || 5
      levelXp += achievement.xp
      while (levelXp >= nextLevelXp) { levelXp -= nextLevelXp; level += 1; nextLevelXp *= 2 }
      return { ...account, xp, level, levelXp, nextLevelXp, achievements: [...(account.achievements || []), achievement.id] }
    }))
    setNotice(`${achievement.title} awarded to ${username} (+${achievement.xp} XP).`)
  }
  function saveAchievement(event) {
    event.preventDefault()
    const title = achievementDraft.title.trim()
    const description = achievementDraft.description.trim()
    if (!title || !description) return setNotice('Add an achievement title and description.')
    const value = { ...achievementDraft, id: achievementDraft.id ? Number(achievementDraft.id) : Math.max(0, ...achievementCatalog.map((item) => item.id)) + 1, title, description, xp: Math.max(0, Number(achievementDraft.xp) || 0), image: achievementDraft.image.trim() }
    setAchievementCatalog((old) => achievementDraft.id ? old.map((item) => item.id === value.id ? value : item) : [...old, value])
    setAchievementDraft({ id: '', title: '', description: '', xp: 10, image: '' })
    setNotice(achievementDraft.id ? 'Achievement updated.' : 'Achievement created.')
  }
  function signUp(event) {
    event.preventDefault()
    const username = signup.username.trim()
    if (!username || !signup.password) return setNotice('Enter a username and password to continue.')
    if (username.toLowerCase() === 'admin' || accounts.some((account) => account.username.toLowerCase() === username.toLowerCase())) return setNotice('That username is reserved or already in use.')
    if (signup.password.length < 6) return setNotice('Choose a password with at least 6 characters.')
    if (signup.password !== signup.confirm) return setNotice('Those passwords do not match.')
    if (signup.bot.trim() !== challenge.answer) { setNotice('The bot check answer was not correct. Try again.'); setChallenge(makeChallenge); return }
    const account = { username, password: signup.password, role: 'member', department: '', createdAt: new Date().toLocaleDateString(), rank: 1, xp: 0, level: 1, levelXp: 0, nextLevelXp: 5, activityCount: 0, achievements: [], supervisor: '', maxAwardRank: 1, delegatedMaxRank: 1 }
    setAccounts((old) => [...old, account]); setCurrentUser({ username, role: 'member', department: '' }); setSection('accounts'); setAccountTab('games'); setNotice(`Welcome, ${username}. Your account is ready.`); setSignup({ username: '', password: '', confirm: '', bot: '' })
  }
  function logIn(event) {
    event.preventDefault()
    const account = accounts.find((entry) => entry.username.toLowerCase() === login.username.trim().toLowerCase() && entry.password === login.password)
    if (!account) return setNotice('We could not match that username and password.')
    if (account.role === 'employee' && login.department !== account.department) return setNotice('Choose the department assigned to this employee account.')
    if (account.role === 'admin' && login.department && login.department !== account.department) return setNotice('Choose the department assigned to this account.')
    setCurrentUser({ username: account.username, role: account.role, department: account.department }); setNotice(`Signed in as ${account.username}.`); setSection(account.role === 'member' ? 'accounts' : 'employee'); if (account.role === 'member') setAccountTab('games')
  }
  function createEmployee(event) {
    event.preventDefault()
    const username = employeeForm.username.trim()
    if (!username || employeeForm.password.length < 6) return setNotice('Enter a username and a password of at least 6 characters.')
    if (username.toLowerCase() === 'admin' || accounts.some((account) => account.username.toLowerCase() === username.toLowerCase())) return setNotice('That username is reserved or already in use.')
    setAccounts((old) => [...old, { username, password: employeeForm.password, role: 'employee', department: employeeForm.department, createdAt: new Date().toLocaleDateString(), rank: 1, xp: 0, level: 1, levelXp: 0, nextLevelXp: 5, activityCount: 0, achievements: [], supervisor: employeeForm.supervisor || 'admin', maxAwardRank: 1, delegatedMaxRank: 1 }])
    setEmployeeForm({ username: '', password: '', department: 'Web Development', supervisor: 'admin' }); setNotice(`Employee account created for ${username}.`)
  }
  function sendMessage(event) {
    event.preventDefault()
    if (!chatText.trim() || !currentUser) return
    setMessages((old) => [...old, { id: `${Date.now()}-${Math.random()}`, from: currentUser.username, role: currentUser.role, department: currentUser.department, target: chatTarget, text: chatText.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])
    recordProgress()
    setChatText('')
  }
  function visibleMessages() {
    if (!currentUser) return []
    return messages.filter((message) => chatTarget === 'department'
      ? message.target === 'department' && message.department === currentUser.department
      : (message.target === currentUser.username && message.from === chatTarget) || (message.from === currentUser.username && message.target === chatTarget))
  }
  function saveCode(value) {
    setCodeText(value)
    setProjects((old) => old.map((project) => project.id === activeProject ? { ...project, code: value } : project))
  }
  function renameProject(event) {
    event.preventDefault()
    if (!projectNameDraft.trim()) return
    setProjects((old) => old.map((project) => project.id === activeProject ? { ...project, name: projectNameDraft.trim() } : project))
    setProjectNameDraft('')
  }
  function updateProjectLanguage(language) {
    setProjects((old) => old.map((project) => project.id === activeProject ? { ...project, language } : project))
  }
  function setReportAwardLimit(username, value) {
    const limit = Number(value)
    const supervisorAccount = accounts.find((account) => account.username === currentUser?.username)
    const supervisorLimit = isAdmin ? 10 : (supervisorAccount?.delegatedMaxRank || supervisorAccount?.rank || 1)
    if (limit < 1 || limit > supervisorLimit) return setNotice(`Your maximum delegated rank is ${supervisorLimit}.`)
    setAccounts((old) => old.map((account) => account.username === username ? { ...account, maxAwardRank: limit } : account))
    setNotice(`${username}'s maximum promotion rank is now ${limit}.`)
  }
  function addProject(event) {
    event.preventDefault()
    if (!newProjectName.trim()) return
    const project = { id: `${Date.now()}`, name: newProjectName.trim(), language: 'JavaScript', code: '// Shared team project\n\n' }
    setProjects((old) => [...old, project]); setActiveProject(project.id); setCodeText(project.code); setNewProjectName(''); recordProgress()
  }
  function promote(username) {
    if (!isAdmin || username === 'admin') return
    setAccounts((old) => old.map((account) => account.username === username ? { ...account, role: 'admin' } : account))
    setNotice(`${username} has been promoted to administrator.`)
  }
  function demoteAccount(username) {
    if (!isAdmin || username === 'admin') return
    const account = accounts.find((entry) => entry.username === username)
    if (!account || (account.rank || 1) <= 1) return
    const rank = (account.rank || 1) - 1
    setAccounts((old) => old.map((entry) => entry.username === username
      ? { ...entry, rank, maxAwardRank: Math.min(entry.maxAwardRank || rank, rank), delegatedMaxRank: Math.min(entry.delegatedMaxRank || rank, rank) }
      : entry))
    setNotice(`${username} was moved down to rank ${rank}.`)
  }
  function fireAccount(username) {
    const account = accounts.find((entry) => entry.username === username)
    if (!account || username === 'admin' || (!isAdmin && (currentRank < 2 || (account.rank || 1) >= currentRank || account.role === 'admin'))) return
    const notifiedSuperior = account.supervisor || 'admin'
    const noticeItem = { id: `${Date.now()}-${Math.random()}`, username: notifiedSuperior, text: `${currentUser.username} removed ${username} from the workspace.`, time: new Date().toLocaleString() }
    setNotifications((old) => [...old, noticeItem])
    setAccounts((old) => old.filter((entry) => entry.username !== username).map((entry) => entry.supervisor === username ? { ...entry, supervisor: 'admin' } : entry))
    setMessages((old) => old.filter((message) => message.from !== username && message.target !== username))
    setPromotions((old) => old.filter((request) => request.username !== username && request.superior !== username && request.finalReviewer !== username))
    setSelectedAccount('')
    setNotice(`${username}'s account was removed. ${notifiedSuperior} has been notified.`)
  }
  function signOut() { setCurrentUser(null); setSection('home'); setNotice('You have signed out.') }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <div className="topbar">
            <a className="brand" href="index.html" aria-label="H/P Incorporated home" onClick={() => !product && setSection('home')}>
              <img src="https://uploads.onecompiler.io/44vve7ux2/avatar-1788171333186/IMG_1529.jpeg" alt="" />
              <span>H/P <strong>Incorporated</strong></span>
            </a>
            <div className="theme-control"><label htmlFor="theme-select">Appearance</label><select id="theme-select" value={theme} onChange={(event) => setTheme(event.target.value)}>{themes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
          </div>
          <nav className="primary-nav" aria-label="Main navigation"><ul>
            <li><a className={!product && section === 'home' ? 'active' : ''} href="index.html" onClick={(event) => { if (!product) { event.preventDefault(); setSection('home') } }}>Home</a></li>
            <li><a className={!product && section === 'products' ? 'active' : ''} href="index.html#products" onClick={(event) => { if (!product) { event.preventDefault(); setSection('products') } }}>Products</a></li>
            <li><button className={!product && section === 'accounts' ? 'active' : ''} onClick={() => { setSection('accounts'); setNotice('') }}>Accounts</button></li>
            <li><button className={!product && section === 'terms' ? 'active' : ''} onClick={() => setSection('terms')}>T&amp;Cs</button></li>
            <li><button className={!product && section === 'privacy' ? 'active' : ''} onClick={() => setSection('privacy')}>Privacy</button></li>
            <li><button className={!product && section === 'employee' ? 'active' : ''} onClick={() => { setSection('employee'); setNotice('') }}>Employee area</button></li>
          </ul></nav>
        </div>
      </header>

      <main>
        {product ? <div className="detail-layout">
          <a className="back-link" href="index.html#products">← All products</a>
          <section className="detail-card"><div className="detail-logo-wrap"><ServiceLogo item={product} /></div><div className="detail-copy"><span className="eyebrow">{product.category} · H/P Digital</span><h1>{product.title}</h1><p>{product.detail}</p><a className="primary-button" href={product.url} target="_blank" rel="noreferrer">Visit {product.title}<span aria-hidden="true"> ↗</span></a></div></section>
          <section className="product-detail-extra"><div className="detail-tabs" role="tablist" aria-label={`${product.title} information`}>{product.sections.map((tab, index) => <button key={tab.label} role="tab" aria-selected={productTab === index} className={productTab === index ? 'selected' : ''} onClick={() => setProductTab(index)}>{tab.label}</button>)}</div><div className="detail-tab-content" role="tabpanel"><span className="eyebrow">{product.category} · {product.sections[productTab].label}</span><h2>{product.sections[productTab].title}</h2><p>{product.sections[productTab].body}</p><ul>{product.sections[productTab].points.map((point) => <li key={point}>{point}</li>)}</ul>{productTab === 4 && <a className="text-link" href={product.url} target="_blank" rel="noreferrer">Open {product.title} ↗</a>}</div></section>
        </div> : <>
          {section === 'home' && <>
            <section className="hero"><div className="hero-copy"><span className="eyebrow">A world of ideas, built for you</span><h1>Digital experiences.<br /><span>Made more useful.</span></h1><p>H/P Incorporated brings together thoughtful tools for work, learning, creativity, and play — all in one place.</p><button className="primary-button" onClick={() => setSection('products')}>Explore our products <span aria-hidden="true">↓</span></button></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-center"><img src="https://uploads.onecompiler.io/44vve7ux2/avatar-1788171333186/IMG_1529.jpeg" alt="" /></div><span className="art-chip chip-one">Create</span><span className="art-chip chip-two">Discover</span><span className="art-chip chip-three">Connect</span></div></section>
            <section className="products-section" id="products"><div className="section-heading"><div><span className="eyebrow">Our digital portfolio</span><h2>Tools for what’s next.</h2></div><p>Explore products designed to make everyday digital life better.</p></div><ProductDirectory products={products} /></section>
            <section className="closing-banner"><span className="eyebrow">One connected experience</span><h2>Find your next favorite tool.</h2><p>From focused work to a well-earned break, there’s something for every moment.</p><button className="text-link button-link" onClick={() => setSection('products')}>Browse all products ↑</button></section>
          </>}
          {section === 'products' && <section className="portal-page"><PanelHeading eyebrow="H/P Digital portfolio" title="Explore our products">Each service has its own dedicated overview and direct link.</PanelHeading><ProductDirectory products={products} detailed /></section>}
          {section === 'accounts' && <section className="portal-page"><PanelHeading eyebrow="H/P account" title="Your account, your starting point">Create a personal account or sign in to continue.</PanelHeading><div className="account-layout" data-account-tab={accountTab}><div className="portal-card"><div className="account-subtabs" role="tablist" aria-label="Account sections"><button className={accountTab === 'profile' ? 'selected' : ''} onClick={() => setAccountTab('profile')}>Account</button><button className={accountTab === 'games' ? 'selected' : ''} onClick={() => setAccountTab('games')}>Bonus websites</button></div><div className="account-auth-content"><div className="segmented-control"><button className={authMode === 'login' ? 'selected' : ''} onClick={() => { setAuthMode('login'); setNotice('') }}>Log in</button><button className={authMode === 'signup' ? 'selected' : ''} onClick={() => { setAuthMode('signup'); setNotice('') }}>Sign up</button></div>{authMode === 'signup' ? <form className="portal-form" onSubmit={signUp}><label>Username<input required autoComplete="username" value={signup.username} onChange={(event) => setSignup({ ...signup, username: event.target.value })} /></label><label>Password<input required type="password" autoComplete="new-password" value={signup.password} onChange={(event) => setSignup({ ...signup, password: event.target.value })} /></label><label>Confirm password<input required type="password" autoComplete="new-password" value={signup.confirm} onChange={(event) => setSignup({ ...signup, confirm: event.target.value })} /></label><label className="bot-check"><span>Quick bot check: what is {challenge.question}?</span><input required inputMode="numeric" aria-label="Bot check answer" value={signup.bot} onChange={(event) => setSignup({ ...signup, bot: event.target.value })} /></label><button className="primary-button" type="submit">Create account</button></form> : <form className="portal-form" onSubmit={logIn}><label>Username<input required autoComplete="username" value={login.username} onChange={(event) => setLogin({ ...login, username: event.target.value })} /></label><label>Password<input required type="password" autoComplete="current-password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /></label><button className="primary-button" type="submit">Log in</button></form>}{notice && <p className="form-notice" role="status">{notice}</p>}{currentUser && <div className="signed-in-card"><span>Signed in as</span><strong>{currentUser.username}</strong><button className="text-link button-link" onClick={signOut}>Sign out</button></div>}</div><div className="bonus-games-content"><span className="eyebrow">Account benefits</span><h2>Bonus websites</h2>{currentUser ? <><p>Enjoy these extra activities while signed in. Your progress and achievements are saved to this browser.</p><div className="bonus-game-grid"><a href="https://hslf44.mimo.run/index.html" target="_blank" rel="noreferrer" onClick={() => recordProgress()}><strong>♠ Blackjack</strong><span>Try a hand of blackjack ↗</span></a><div className="counter-game"><strong>＋ / − Counter</strong><span>Current count: {bonusCounter}</span><div><button onClick={() => { setBonusCounter((value) => value + 1); recordProgress() }}>Increment</button><button onClick={() => { setBonusCounter((value) => value - 1); recordProgress() }}>Decrement</button></div></div><a href="https://zklzj4.mimo.run/index.html" target="_blank" rel="noreferrer" onClick={() => recordProgress()}><strong>🍹 Bar Maid</strong><span>Visit Bar Maid ↗</span></a>{['employee', 'admin'].includes(currentUser.role) && <a href="https://3doqm6.mimo.run/index.html" target="_blank" rel="noreferrer" onClick={() => recordProgress()}><strong>⌕ Quantum Code</strong><span>Open Quantum Code ↗</span></a>}</div></> : <p>Sign in to unlock account games.</p>}</div></div><aside className="portal-card account-aside"><span className="eyebrow">Account information</span><h2>Simple to explore, not production authentication.</h2><p>Accounts and sessions are stored only in this browser. Do not use real or reused passwords. This front-end experience does not provide secure identity verification or server-side bot protection.</p><button className="text-link button-link" onClick={() => { setSection('employee'); setNotice('') }}>Go to employee area →</button></aside></div></section>}
          {section === 'terms' && <section className="portal-page legal-page"><PanelHeading eyebrow="Website information" title="Terms &amp; conditions">A clear guide to using this H/P Incorporated website and its account features.</PanelHeading><article className="portal-card legal-copy"><h2>Using this website</h2><p>This site provides information about H/P Incorporated and links to digital products. Use it lawfully, respectfully, and in a way that does not disrupt the site or other visitors.</p><h2>Product links and availability</h2><p>Products are operated at their linked destinations and may have separate terms, features, or availability. H/P Incorporated website descriptions are informational and may change as services evolve.</p><h2>Accounts and employee workspace</h2><p>Account creation, employee management, messages, and shared code run only in this browser. They are not secure or private, and do not create real employment, access rights, or server-backed collaboration.</p><h2>Acceptable use</h2><p>Do not use this website to impersonate others, share harmful content, or attempt to access systems or data without authorization. The workspace should contain sample content only.</p><h2>Changes and contact</h2><p>Features and these terms may be updated as the website changes. External product services are subject to their own policies and terms.</p><p className="legal-updated">Last updated: June 2026</p></article></section>}
          {section === 'privacy' && <section className="portal-page legal-page"><PanelHeading eyebrow="Your information" title="Privacy policy">What this browser-based website stores and what it does not.</PanelHeading><article className="portal-card legal-copy"><h2>Information you enter</h2><p>This site may store usernames, passwords, employee details, chat messages, and sample code in your browser’s local storage so the interface can work between page refreshes.</p><h2>Local browser storage</h2><p>Your information stays in the current browser profile and is not sent to a H/P server by this application. Anyone with access to this browser profile may be able to view or change that data. Clearing browser storage removes the saved account content.</p><h2>Do not enter sensitive information</h2><p>There is no server-side authentication, encryption, access control, or secure bot verification in this prototype. Do not use a real password or share personal, confidential, or business-sensitive information.</p><h2>External services</h2><p>Product links and externally hosted logos may connect to third-party websites. Their privacy practices are governed by their own policies.</p><h2>Your choices</h2><p>You can sign out and clear this site’s browser storage using your browser settings. This website is not a production account service.</p><p className="legal-updated">Last updated: June 2026</p></article></section>}
          {section === 'employee' && <section className="portal-page employee-page"><div className="employee-brand"><EmployeeLogo /><PanelHeading eyebrow="H/P team workspace" title="Employee area">Choose your department to enter its team space and shared code area.</PanelHeading></div>{!currentUser || currentUser.role === 'member' ? <div className="account-layout"><div className="portal-card"><h2>Employee sign in</h2><form className="portal-form" onSubmit={logIn}><label>Username<input required autoComplete="username" value={login.username} onChange={(event) => setLogin({ ...login, username: event.target.value })} /></label><label>Password<input required type="password" autoComplete="current-password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /></label><label>Department<select required value={login.department} onChange={(event) => setLogin({ ...login, department: event.target.value })}><option value="">Select your department</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.id}</option>)}<option value="Admin">Admin</option></select></label><button className="primary-button" type="submit">Enter employee area</button></form>{notice && <p className="form-notice" role="status">{notice}</p>}<p className="workspace-hint"><strong>Administrator access:</strong> username <code>admin</code>, password <code>admin123</code>, department <code>Network</code>. This account is for local testing and is not secure.</p></div><div className="department-grid">{departments.map((department) => <div className="department-card" key={department.id}><span className="department-logo"><span>{department.icon}</span><small>{department.mark}</small></span><h3>{department.id}</h3><p>{department.description}</p></div>)}</div></div> : <>
            <div className="workspace-welcome"><div><span className="eyebrow">{currentUser.department || 'Administration'}</span><h2>Welcome, {currentUser.username}</h2><p>Your team space is ready. Share updates and work on sample projects together.</p></div><div className="access-card"><img className="access-logo" src="https://uploads.onecompiler.io/44vve7ux2/avatar-1788171333186/IMG_1529.jpeg" alt="H/P" /><span className="access-chip">H/P ACCESS</span><strong>{isAdmin ? '10' : currentRank}</strong><span>{isAdmin ? 'ADMIN ACCESS' : 'RANK ACCESS'}</span><span className="access-barcode" aria-label={`Rank ${currentRank} access barcode`}>{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ width: `${((currentRank * 7 + index * 11) % 3) + 1}px` }} />)}</span></div></div>
            {notifications.filter((item) => item.username === currentUser.username).map((item) => <div className="workspace-notice" key={item.id}><span><strong>Workspace notice</strong> · {item.text}<small>{item.time}</small></span><button aria-label="Dismiss notice" onClick={() => setNotifications((old) => old.filter((noticeItem) => noticeItem.id !== item.id))}>Dismiss</button></div>)}
            <div className="workspace-tabs"><button className={employeePanel === 'team' ? 'selected' : ''} onClick={() => setEmployeePanel('team')}>Team space</button><button className={employeePanel === 'code' ? 'selected' : ''} onClick={() => setEmployeePanel('code')}>Code engine</button><button className={employeePanel === 'career' ? 'selected' : ''} onClick={() => setEmployeePanel('career')}>Career &amp; rewards</button><button className={employeePanel === 'superior' ? 'selected' : ''} onClick={() => setEmployeePanel('superior')}>Superior access{currentRank < 2 && !isAdmin ? ' · Locked' : ''}</button>{isAdmin && <button className={employeePanel === 'manage' ? 'selected' : ''} onClick={() => setEmployeePanel('manage')}>Admin controls</button>}<button className="workspace-signout" onClick={signOut}>Sign out</button></div>
            {employeePanel === 'team' && <div className="workspace-grid"><section className="portal-card team-card"><div className="workspace-card-heading"><div><span className="eyebrow">{currentUser.department || 'Admin'} team</span><h2>Team messages</h2></div><span className="live-pill">Local workspace</span></div><label className="chat-select-label">Conversation<select value={chatTarget} onChange={(event) => setChatTarget(event.target.value)}><option value="department">Department chat</option><option value="admin">Message admin</option>{activeMembers.filter((member) => member.username !== currentUser.username).map((member) => <option key={member.username} value={member.username}>Message {member.username}</option>)}</select></label><div className="message-list" aria-live="polite">{visibleMessages().length ? visibleMessages().map((message) => <div className={`message-bubble ${message.from === currentUser.username ? 'own-message' : ''}`} key={message.id}><div><strong>{message.from}</strong>{message.role === 'admin' && <span className="mini-admin">10</span>}<time>{message.time}</time></div><p>{message.text}</p></div>) : <p className="empty-state">No messages here yet. Start the conversation.</p>}</div><form className="message-form" onSubmit={sendMessage}><input aria-label="Write a team message" placeholder="Write a message…" value={chatText} onChange={(event) => setChatText(event.target.value)} /><button className="primary-button" type="submit">Send</button></form></section><aside className="portal-card team-roster"><span className="eyebrow">People</span><h2>{currentUser.department || 'Admin'} team</h2>{isAdmin ? <p className="roster-note">You can view accounts and assign team access from Admin controls.</p> : null}{activeMembers.length ? activeMembers.map((member) => <div className="roster-person" key={member.username}><span className="avatar-dot">{member.username.slice(0, 1).toUpperCase()}</span><span><strong>{member.username}</strong><small>{member.role === 'admin' ? 'Administrator' : member.department}</small></span>{member.role === 'admin' && <span className="mini-admin">10</span>}</div>) : <p className="empty-state">No other employee accounts are assigned to this department yet.</p>}<div className="department-logo compact-department"><span>{departments.find((item) => item.id === currentUser.department)?.icon || '✦'}</span><small>{currentUser.department || 'Admin'}</small></div></aside></div>}
            {employeePanel === 'code' && <section className="portal-card code-workspace"><div className="workspace-card-heading"><div><span className="eyebrow">Collaborative project space</span><h2>H/P code engine</h2><p>Write and save shared project code in this browser.</p></div><span className="live-pill">Shared locally</span></div><div className="code-toolbar"><label htmlFor="project-select">Project<select id="project-select" value={activeProject} onChange={(event) => { setActiveProject(event.target.value); setCodeText(projects.find((project) => project.id === event.target.value)?.code || ''); setProjectNameDraft('') }}>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label><label htmlFor="language-select">Language<select id="language-select" value={activeProjectData?.language || 'JavaScript'} onChange={(event) => updateProjectLanguage(event.target.value)}>{codeLanguages.map((language) => <option key={language} value={language}>{language}</option>)}</select></label><span>Editing as <strong>{currentUser.username}</strong></span></div><form className="project-rename-form" onSubmit={renameProject}><input aria-label="Rename current project" placeholder={activeProjectData?.name || 'Project name'} value={projectNameDraft} onChange={(event) => setProjectNameDraft(event.target.value)} /><button type="submit">Rename project</button></form><textarea className="code-editor" spellCheck="false" aria-label={`Shared ${activeProjectData?.language || 'JavaScript'} project code`} value={codeText || currentCode} onChange={(event) => saveCode(event.target.value)} /><div className="code-footer"><span>Changes save automatically in this browser.</span><form className="new-project-form" onSubmit={addProject}><input aria-label="New project name" placeholder="New project name" value={newProjectName} onChange={(event) => setNewProjectName(event.target.value)} /><button type="submit">＋ New project</button></form></div></section>}
            {employeePanel === 'career' && <div className="career-layout"><section className="portal-card career-summary"><span className="eyebrow">Career progression</span><h2>Level {accounts.find((account) => account.username === currentUser.username)?.level || 1} · {accounts.find((account) => account.username === currentUser.username)?.xp || 0} XP</h2><div className="level-meter"><span style={{ width: `${Math.min(100, ((accounts.find((account) => account.username === currentUser.username)?.levelXp || 0) / (accounts.find((account) => account.username === currentUser.username)?.nextLevelXp || 5)) * 100)}%` }} /></div><p>{accounts.find((account) => account.username === currentUser.username)?.levelXp || 0} / {accounts.find((account) => account.username === currentUser.username)?.nextLevelXp || 5} XP toward the next level. The XP requirement doubles at each level.</p><div className="rank-display"><RankBadge rank={accounts.find((account) => account.username === currentUser.username)?.rank || 1} /><span>Promotion rank is reviewed separately from experience levels.</span></div><h3>Achievements · {accounts.find((account) => account.username === currentUser.username)?.achievements?.length || 0} / {achievementCatalog.length}</h3><div className="achievement-list">{achievementCatalog.map((achievement) => { const unlocked = (accounts.find((account) => account.username === currentUser.username)?.achievements || []).includes(achievement.id); return <div className={`achievement-item ${unlocked ? 'unlocked' : ''}`} key={achievement.id}>{achievement.image && <img className="achievement-image" src={achievement.image} alt="" />}<strong>{achievement.title}</strong><span>{unlocked ? `Earned · ${achievement.xp} XP` : achievement.description}</span></div> })}</div></section><div className="career-side"><section className="portal-card"><span className="eyebrow">Promotion request</span><h2>Request a rank review</h2><form className="portal-form" onSubmit={createPromotionRequest}><label>Requested rank<select name="requestedRank" defaultValue=""><option value="" disabled>Choose a rank</option>{Array.from({ length: 10 }, (_, index) => index + 1).filter((rank) => rank > (accounts.find((account) => account.username === currentUser.username)?.rank || 1)).map((rank) => <option value={rank} key={rank}>{rank} · {rankName(rank)}</option>)}</select></label><label>Reason for request<textarea name="reason" required rows="4" placeholder="Describe your contributions and why this rank is appropriate." /></label><button className="primary-button" type="submit">Submit for review</button></form></section><section className="portal-card promotion-review"><span className="eyebrow">Promotion workflow</span><h2>Requests for review</h2>{promotions.filter((request) => request.status === 'pending-superior' && request.superior === currentUser.username || request.status === 'pending-final' && request.finalReviewer === currentUser.username).length ? promotions.filter((request) => request.status === 'pending-superior' && request.superior === currentUser.username || request.status === 'pending-final' && request.finalReviewer === currentUser.username).map((request) => <article className="promotion-request" key={request.id}><strong>{request.username} · Rank {request.currentRank} → {request.requestedRank}</strong><p>{request.reason}</p><small>{request.status === 'pending-superior' ? `Direct superior: ${request.superior}` : `Final review by: ${request.finalReviewer}`}</small>{request.status === 'pending-final' && <label className="max-rank-field">Maximum rank<select value={promotionMaxRank} onChange={(event) => setPromotionMaxRank(Number(event.target.value))}>{Array.from({ length: 10 }, (_, index) => index + 1).map((rank) => <option key={rank} value={rank}>{rank} · {rankName(rank)}</option>)}</select></label>}<div className="promotion-actions"><button onClick={() => reviewPromotion(request.id, 'approve')}>{request.status === 'pending-final' ? 'Approve rank' : 'Recommend onward'}</button><button onClick={() => reviewPromotion(request.id, 'cancel')}>Cancel request</button></div></article>) : <p className="empty-state">No promotion requests are waiting for your review.</p>}{promotions.filter((request) => request.username === currentUser.username).length > 0 && <div className="my-requests"><h3>My requests</h3>{promotions.filter((request) => request.username === currentUser.username).map((request) => <p key={request.id}><strong>{request.requestedRank} · {rankName(request.requestedRank)}</strong> — {request.status === 'pending-superior' ? `Awaiting ${request.superior}` : request.status === 'pending-final' ? `Awaiting ${request.finalReviewer}` : request.status === 'approved' ? `Approved at rank ${request.approvedRank}` : 'Cancelled'}</p>)}</div>}</section></div></div>}
            {employeePanel === 'superior' && (currentRank < 2 && !isAdmin ? <section className="portal-card superior-locked"><span className="eyebrow">Superior access</span><h2>Locked · Rank 2 required</h2><p>Superior tools unlock at rank 2. Your current rank is {currentRank}. You can still view promotion requests assigned to you in Career &amp; rewards.</p></section> : <section className="portal-card superior-panel"><div className="workspace-card-heading"><div><span className="eyebrow">Superior tools</span><h2>Team rank limits &amp; recognition</h2><p>Set promotion limits for direct reports and recognize their achievements. Your maximum delegated rank is {isAdmin ? 10 : (accounts.find((account) => account.username === currentUser.username)?.delegatedMaxRank || currentRank)}.</p></div><span className="live-pill">Rank {currentRank}</span></div><h3 className="admin-subheading">Direct reports</h3>{directReports.length ? directReports.map((report) => <div className="superior-report" key={report.username}><span className="avatar-dot">{report.username.slice(0, 1).toUpperCase()}</span><div><strong>{report.username}</strong><small>{report.department} · Rank {report.rank || 1}</small></div><label>Maximum rank<select value={report.maxAwardRank || 1} onChange={(event) => setReportAwardLimit(report.username, event.target.value)}>{Array.from({ length: isAdmin ? 10 : (accounts.find((account) => account.username === currentUser.username)?.delegatedMaxRank || currentRank) }, (_, index) => index + 1).map((rank) => <option key={rank} value={rank}>{rank} · {rankName(rank)}</option>)}</select></label><label className="award-achievement">Award achievement<select defaultValue="" onChange={(event) => { if (event.target.value) { grantAchievement(report.username, event.target.value); event.target.value = '' } }}><option value="">Choose an unearned achievement</option>{achievementCatalog.filter((item) => !(report.achievements || []).includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.title} · {item.xp} XP</option>)}</select></label></div>) : <p className="empty-state">No employee accounts currently report to you.</p>}<h3 className="admin-subheading">Eligible for removal</h3>{accounts.filter((account) => account.username !== currentUser.username && account.username !== 'admin' && account.role !== 'admin' && (isAdmin || (account.rank || 1) < currentRank)).length ? accounts.filter((account) => account.username !== currentUser.username && account.username !== 'admin' && account.role !== 'admin' && (isAdmin || (account.rank || 1) < currentRank)).map((account) => <div className="superior-report" key={`fire-${account.username}`}><span className="avatar-dot">{account.username.slice(0, 1).toUpperCase()}</span><div><strong>{account.username}</strong><small>{account.department || 'Member'} · Rank {account.rank || 1} · Superior: {account.supervisor || 'admin'}</small></div><button className="fire-button" onClick={() => fireAccount(account.username)}>Remove account</button></div>) : <p className="empty-state">No lower-ranked accounts are eligible.</p>}</section>)}
            {employeePanel === 'manage' && isAdmin && <div className="admin-layout"><section className="portal-card"><span className="eyebrow">Administrator · Access card 10</span><h2>Create employee account</h2><form className="portal-form" onSubmit={createEmployee}><label>Username<input required value={employeeForm.username} onChange={(event) => setEmployeeForm({ ...employeeForm, username: event.target.value })} /></label><label>Temporary password<input required type="password" value={employeeForm.password} onChange={(event) => setEmployeeForm({ ...employeeForm, password: event.target.value })} /><small>Use a unique password for this local workspace; it is stored as plain browser data.</small></label><label>Department<select value={employeeForm.department} onChange={(event) => setEmployeeForm({ ...employeeForm, department: event.target.value })}>{departments.map((department) => <option key={department.id} value={department.id}>{department.id}</option>)}</select></label><label>Direct superior<select value={employeeForm.supervisor} onChange={(event) => setEmployeeForm({ ...employeeForm, supervisor: event.target.value })}>{accounts.filter((account) => account.role === 'admin' || account.role === 'employee').map((account) => <option key={account.username} value={account.username}>{account.username}</option>)}</select></label><button className="primary-button" type="submit">Create employee</button></form></section><section className="portal-card account-list"><span className="eyebrow">Workspace access</span><h2>Accounts &amp; roles</h2><div className="admin-stats"><div><strong>{accounts.length}</strong><span>Total accounts</span></div><div><strong>{accounts.filter((account) => account.role === 'employee').length}</strong><span>Employees</span></div><div><strong>{promotions.filter((request) => request.status.startsWith('pending')).length}</strong><span>Pending reviews</span></div></div><label className="admin-search">Find an account<input type="search" value={accountSearch} onChange={(event) => setAccountSearch(event.target.value)} placeholder="Search username, role, or department" /></label>{accounts.filter((account) => `${account.username} ${account.role} ${account.department}`.toLowerCase().includes(accountSearch.toLowerCase())).map((account) => <div className="account-row" key={account.username}><span className="avatar-dot">{account.username.slice(0, 1).toUpperCase()}</span><span className="account-row-info"><strong>{account.username}</strong><small>{account.role === 'admin' ? 'Administrator' : account.role === 'employee' ? account.department : 'Personal member account'}</small></span><RankBadge rank={account.rank || (account.role === 'admin' ? 10 : 1)} /><div className="account-actions"><button className="promote-button" onClick={() => setSelectedAccount(selectedAccount === account.username ? '' : account.username)}>{selectedAccount === account.username ? 'Close details' : 'View details'}</button>{account.username !== 'admin' && <><button className="promote-button" disabled={(account.rank || 1) <= 1} onClick={() => demoteAccount(account.username)}>Demote rank</button><button className="fire-button" onClick={() => fireAccount(account.username)}>Remove account</button></>}</div></div>)}{selectedAccount && accounts.find((account) => account.username === selectedAccount) && <section className="account-detail-panel"><span className="eyebrow">Account details</span><h3>{selectedAccount}</h3>{(() => { const account = accounts.find((entry) => entry.username === selectedAccount); return <dl><div><dt>Role</dt><dd>{account.role === 'admin' ? 'Administrator' : account.role === 'employee' ? 'Employee' : 'Personal member'}</dd></div><div><dt>Department</dt><dd>{account.department || 'Not assigned'}</dd></div><div><dt>Rank</dt><dd>{account.rank || 1} · {rankName(account.rank || 1)}</dd></div><div><dt>Experience</dt><dd>Level {account.level || 1} · {account.xp || 0} XP</dd></div><div><dt>Achievements</dt><dd>{account.achievements?.length || 0} / {achievementCatalog.length}</dd></div><div><dt>Direct superior</dt><dd>{account.supervisor || 'None'}</dd></div><div><dt>Created</dt><dd>{account.createdAt || 'Unknown'}</dd></div></dl> })()}</section>}</section><section className="portal-card achievement-admin"><span className="eyebrow">Recognition library</span><h2>Create or edit achievements</h2><p>Achievements can include optional artwork. XP is added to the recipient when a superior awards one.</p><form className="portal-form" onSubmit={saveAchievement}><label>Edit existing achievement<select value={achievementDraft.id} onChange={(event) => { const selected = achievementCatalog.find((item) => item.id === Number(event.target.value)); setAchievementDraft(selected ? { ...selected } : { id: '', title: '', description: '', xp: 10, image: '' }) }}><option value="">Create a new achievement</option>{achievementCatalog.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label><label>Title<input required value={achievementDraft.title} onChange={(event) => setAchievementDraft({ ...achievementDraft, title: event.target.value })} /></label><label>Description<textarea required rows="3" value={achievementDraft.description} onChange={(event) => setAchievementDraft({ ...achievementDraft, description: event.target.value })} /></label><label>XP reward<input type="number" min="0" value={achievementDraft.xp} onChange={(event) => setAchievementDraft({ ...achievementDraft, xp: event.target.value })} /></label><label>Image URL (optional)<input type="url" placeholder="https://…" value={achievementDraft.image} onChange={(event) => setAchievementDraft({ ...achievementDraft, image: event.target.value })} /></label><button className="primary-button" type="submit">{achievementDraft.id ? 'Save achievement' : 'Create achievement'}</button></form><div className="achievement-admin-list">{achievementCatalog.map((item) => <div className="achievement-admin-item" key={item.id}>{item.image && <img src={item.image} alt="" /> }<span><strong>{item.title}</strong><small>{item.xp} XP · {item.description}</small></span><button className="promote-button" onClick={() => setAchievementDraft({ ...item })}>Edit</button></div>)}</div></section></div>}
          </>}</section>}
        </>}
      </main>
      <footer><div className="footer-inner"><a className="footer-brand" href="index.html" onClick={() => !product && setSection('home')}>H/P Incorporated</a><p>Independent digital products for work, learning, and play.</p><span>© 2026 H/P Incorporated. All rights reserved.</span></div></footer>
    </div>
  )
}

export default App
