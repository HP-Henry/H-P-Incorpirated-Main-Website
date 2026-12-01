const NEWS_URL = 'https://hp-news-ten.vercel.app/'
const NEWS_LOGO = 'https://uploads.onecompiler.io/44vve7ux2/1793042563179/IMG_2820.jpeg'
const ADMIN_HINT = /administrator\s+access\s*:?.*?(admin123|department\s+network)/i

function removeExposedAdminHint() {
  document.querySelectorAll('p,small,div,section,article').forEach((element) => {
    if (element.children.length === 0 && ADMIN_HINT.test(element.textContent || '')) element.remove()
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

function applyEnhancements() {
  removeExposedAdminHint()
  ensureNewsProduct()
}

applyEnhancements()
const observer = new MutationObserver(applyEnhancements)
observer.observe(document.documentElement, { childList: true, subtree: true })
