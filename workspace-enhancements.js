const RANKS = [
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
]
const NEWS_URL = 'https://hp-news-ten.vercel.app/'
const NEWS_LOGO = 'https://uploads.onecompiler.io/44vve7ux2/1793042563179/IMG_2820.jpeg'

function readJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback } catch { return fallback }
}

function normalizeAdmin() {
  const accounts = readJson('hp-accounts', [])
  if (Array.isArray(accounts)) {
    const fixed = accounts.map((account) => account?.username === 'admin'
      ? { ...account, role: 'admin', department: 'Administration', rank: 10, maxAwardRank: 10, delegatedMaxRank: 10 }
      : account)
    if (JSON.stringify(fixed) !== JSON.stringify(accounts)) localStorage.setItem('hp-accounts', JSON.stringify(fixed))
  }
  const session = readJson('hp-session', null)
  if (session?.username === 'admin' && (session.department !== 'Administration' || session.role !== 'admin')) {
    localStorage.setItem('hp-session', JSON.stringify({ ...session, role: 'admin', department: 'Administration' }))
  }
}

function removeAdminHint() {
  const hint = /administrator\s+access\s*:.*?(admin123|department\s+network|password)/is
  document.querySelectorAll('.workspace-hint, p, small').forEach((element) => {
    if (hint.test(element.textContent || '')) element.remove()
  })
}

function ensureAdminDepartmentOption() {
  document.querySelectorAll('select').forEach((select) => {
    if ([...select.options].some((option) => option.value === 'Administration')) return
    if ([...select.options].some((option) => option.value === 'Network') && [...select.options].some((option) => option.value === '')) {
      const option = document.createElement('option')
      option.value = 'Administration'
      option.textContent = 'Administration'
      select.append(option)
    }
  })
}

function ensureNewsProduct() {
  document.querySelectorAll('.catalog-groups').forEach((catalog) => {
    if (catalog.querySelector('[data-hp-news-product]')) return
    const section = document.createElement('section')
    section.className = 'catalog-group'
    section.dataset.hpNewsProduct = 'true'
    section.innerHTML = `<div class="catalog-heading"><div><span class="eyebrow">H/P portfolio</span><h2>News &amp; current affairs</h2></div><p>Catch up with stories and updates through H/P News.</p></div><div class="service-grid"><a class="service-card" href="${NEWS_URL}" target="_blank" rel="noopener noreferrer"><div class="card-top"><img class="service-logo" src="${NEWS_LOGO}" alt="H/P News logo"><span class="card-arrow" aria-hidden="true">↗</span></div><span class="card-category">News &amp; media</span><h3>H/P News</h3><p>Explore news, stories and current updates with H/P News.</p><span class="card-link">Visit H/P News <span aria-hidden="true">→</span></span></a></div>`
    catalog.append(section)
  })
}

function rankBarcode(rank) {
  const bars = Array.from({ length: 12 }, (_, index) => ((rank * 7 + index * 11) % 3) + 1)
  return `<span class="rank-barcode" aria-hidden="true">${bars.map((width) => `<i style="width:${width}px"></i>`).join('')}</span>`
}

function ensureRankList() {
  const summary = document.querySelector('.career-summary')
  if (!summary || summary.querySelector('[data-hp-ranks]')) return
  const list = document.createElement('section')
  list.dataset.hpRanks = 'true'
  list.setAttribute('aria-label', 'All ten ranks and barcodes')
  list.style.cssText = 'display:grid;gap:7px;margin-top:18px;max-height:300px;overflow:auto'
  list.innerHTML = RANKS.map((name, index) => `<div style="display:flex;align-items:center;gap:10px;padding:8px;background:var(--background);border:1px solid var(--border);border-radius:8px">${rankBarcode(index + 1)}<strong style="font-size:.72rem">Rank ${index + 1}</strong><span style="color:var(--muted);font-size:.68rem">${name}</span></div>`).join('')
  summary.append(list)
}

function addExperience(account, xp) {
  let level = account.level || 1
  let levelXp = (account.levelXp || 0) + xp
  let nextLevelXp = account.nextLevelXp || 5
  while (levelXp >= nextLevelXp) { levelXp -= nextLevelXp; level += 1; nextLevelXp *= 2 }
  return { ...account, xp: (account.xp || 0) + xp, level, levelXp, nextLevelXp }
}

function ensureAchievementAwarder() {
  const container = document.querySelector('.career-layout, .superior-panel')
  if (!container || container.querySelector('[data-hp-achievement-awarder]')) return
  const session = readJson('hp-session', null)
  const accounts = readJson('hp-accounts', [])
  const catalog = readJson('hp-achievements', [])
  if (!session || !Array.isArray(accounts) || !Array.isArray(catalog)) return
  const actor = accounts.find((account) => account.username === session.username)
  if (!actor || (actor.role !== 'admin' && (actor.rank || 1) < 2)) return

  const panel = document.createElement('section')
  panel.dataset.hpAchievementAwarder = 'true'
  panel.className = 'portal-card'
  panel.style.marginTop = '16px'
  panel.innerHTML = `<span class="eyebrow">Team recognition</span><h2>Award an achievement</h2><p>Higher-ranked team members can recognize an employee's contribution.</p><form data-award-form class="portal-form"><label>Employee<select name="employee" required><option value="">Choose an employee</option></select></label><label>Achievement<select name="achievement" required><option value="">Choose an achievement</option></select></label><button class="primary-button" type="submit">Award achievement</button><p data-award-notice class="form-notice" role="status" hidden></p></form>`
  const employeeSelect = panel.querySelector('[name="employee"]')
  const achievementSelect = panel.querySelector('[name="achievement"]')
  accounts.filter((account) => account.username !== actor.username && account.username !== 'admin' && (actor.role === 'admin' || (actor.rank || 1) > (account.rank || 1))).forEach((account) => {
    const option = document.createElement('option')
    option.value = account.username
    option.textContent = `${account.username} · Rank ${account.rank || 1}`
    employeeSelect.append(option)
  })
  catalog.forEach((achievement) => {
    const option = document.createElement('option')
    option.value = String(achievement.id)
    option.textContent = `${achievement.title} (+${achievement.xp || 0} XP)`
    achievementSelect.append(option)
  })
  panel.querySelector('[data-award-form]').addEventListener('submit', (event) => {
    event.preventDefault()
    const username = employeeSelect.value
    const achievement = catalog.find((item) => String(item.id) === achievementSelect.value)
    const currentAccounts = readJson('hp-accounts', [])
    const recipient = currentAccounts.find((account) => account.username === username)
    const currentActor = currentAccounts.find((account) => account.username === session.username)
    const authorized = currentActor && recipient && (currentActor.role === 'admin' || (currentActor.rank || 1) > (recipient.rank || 1))
    if (!authorized || !achievement || (recipient.achievements || []).includes(achievement.id)) {
      const notice = panel.querySelector('[data-award-notice]')
      notice.hidden = false
      notice.textContent = 'Choose a valid employee and an achievement they have not earned.'
      return
    }
    const updated = currentAccounts.map((account) => account.username === username
      ? { ...addExperience(account, Number(achievement.xp) || 0), achievements: [...(account.achievements || []), achievement.id] }
      : account)
    localStorage.setItem('hp-accounts', JSON.stringify(updated))
    window.location.reload()
  })
  container.append(panel)
}

function applyEnhancements() {
  normalizeAdmin()
  removeAdminHint()
  ensureAdminDepartmentOption()
  ensureNewsProduct()
  ensureRankList()
  ensureAchievementAwarder()
}

applyEnhancements()
new MutationObserver(applyEnhancements).observe(document.documentElement, { childList: true, subtree: true })
