const RANKS = [
  { rank: 1, name: 'Associate / Coordinator / Junior Staff' },
  { rank: 2, name: 'Senior Specialist / Senior Associate' },
  { rank: 3, name: 'Supervisor / Team Lead' },
  { rank: 4, name: 'Manager' },
  { rank: 5, name: 'Director' },
  { rank: 6, name: 'Vice President (VP)' },
  { rank: 7, name: 'Senior Vice President (SVP)' },
  { rank: 8, name: 'Executive Vice President (EVP) / President' },
  { rank: 9, name: 'C-Suite Executive' },
  { rank: 10, name: 'Board of Directors / Chairperson' },
]

const NEWS_URL = 'https://hp-news-ten.vercel.app/'
const NEWS_LOGO = 'https://uploads.onecompiler.io/44vve7ux2/1793042563179/IMG_2820.jpeg'

function normalizeAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem('hp-accounts') || '[]')
    if (!Array.isArray(accounts)) return
    let changed = false
    const normalized = accounts.map((account) => {
      if (account.username !== 'admin') return account
      changed ||= account.department !== 'Administration'
      return {
        ...account,
        department: 'Administration',
        role: 'admin',
        rank: 10,
        maxAwardRank: 10,
        delegatedMaxRank: 10,
      }
    })
    if (changed) localStorage.setItem('hp-accounts', JSON.stringify(normalized))
  } catch {}
}

function normalizeSession() {
  try {
    const session = JSON.parse(localStorage.getItem('hp-session') || 'null')
    if (session?.username === 'admin') {
      localStorage.setItem('hp-session', JSON.stringify({ ...session, role: 'admin', department: 'Administration' }))
    }
  } catch {}
}

function removeAdminHint() {
  const hint = /administrator\s+access\s*:.*?(admin123|department\s+network|password)/is
  document.querySelectorAll('p, small, div, section, article, .workspace-hint').forEach((element) => {
    if (element.children.length === 0 && hint.test(element.textContent || '')) element.remove()
  })
}

function ensureNewsProduct() {
  document.querySelectorAll('.catalog-groups').forEach((catalog) => {
    if (catalog.querySelector('[data-hp-news-product]')) return
    const section = document.createElement('section')
    section.className = 'catalog-group'
    section.dataset.hpNewsProduct = 'true'
    section.innerHTML = `
      <div class="catalog-heading">
        <div><span class="eyebrow">H/P portfolio</span><h2>News &amp; current affairs</h2></div>
        <p>Catch up with stories and updates through H/P News.</p>
      </div>
      <div class="service-grid">
        <a class="service-card" href="${NEWS_URL}" target="_blank" rel="noopener noreferrer">
          <div class="card-top"><img class="service-logo" src="${NEWS_LOGO}" alt="H/P News logo"><span class="card-arrow" aria-hidden="true">↗</span></div>
          <span class="card-category">News &amp; media</span>
          <h3>H/P News</h3>
          <p>Explore news, stories and current updates with H/P News.</p>
          <span class="card-link">Visit H/P News <span aria-hidden="true">→</span></span>
        </a>
      </div>`
    catalog.append(section)
  })
}

function barcodeMarkup(rank) {
  const bars = Array.from({ length: 12 }, (_, index) => ((rank * 7 + index * 11) % 3) + 1)
  return `<span class="rank-barcode" aria-hidden="true">${bars.map((width) => `<i style="width:${width}px"></i>`).join('')}</span>`
}

function ensureRankDisplay() {
  const career = document.querySelector('.career-summary')
  if (!career || career.querySelector('[data-hp-ranks]')) return
  const panel = document.createElement('div')
  panel.dataset.hpRanks = 'true'
  panel.style.cssText = 'display:grid;gap:7px;margin-top:18px;max-height:260px;overflow:auto'
  panel.innerHTML = RANKS.map(({ rank, name }) => `
    <div style="display:flex;align-items:center;gap:10px;padding:8px;background:var(--background);border:1px solid var(--border);border-radius:8px">
      ${barcodeMarkup(rank)}
      <strong style="font-size:.72rem">Rank ${rank}</strong>
      <span style="color:var(--muted);font-size:.68rem">${name}</span>
    </div>`).join('')
  career.append(panel)
}

function applyEnhancements() {
  normalizeAccounts()
  normalizeSession()
  removeAdminHint()
  ensureNewsProduct()
  ensureRankDisplay()
}

applyEnhancements()
const observer = new MutationObserver(applyEnhancements)
observer.observe(document.documentElement, { childList: true, subtree: true })
