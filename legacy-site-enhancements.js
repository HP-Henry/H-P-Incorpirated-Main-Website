const NEWS_URL = 'https://hp-news-ten.vercel.app/'
const ADMIN_HINT = /administrator access:\s*username\s+admin\s*,\s*password\s+admin123\s*,\s*department\s+network\.?\s*this account is for local testing and is not secure\.?/i

function hideLegacyAdminHint() {
  document.querySelectorAll('p,small,div,section,article').forEach((element) => {
    if (element.children.length === 0 && ADMIN_HINT.test(element.textContent || '')) element.remove()
    else if (element.classList?.contains('workspace-hint') && ADMIN_HINT.test(element.textContent || '')) element.remove()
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
        <p>Catch up with stories and updates on H/P News.</p>
      </div>
      <div class="service-grid">
        <a class="service-card" href="${NEWS_URL}" target="_blank" rel="noopener noreferrer">
          <div class="card-top"><span class="service-monogram" aria-hidden="true">N</span><span class="card-arrow" aria-hidden="true">↗</span></div>
          <span class="card-category">News &amp; media</span>
          <h3>H/P News</h3>
          <p>Explore news, stories and current updates with H/P News.</p>
          <span class="card-link">Visit H/P News <span aria-hidden="true">→</span></span>
        </a>
      </div>`
    catalog.append(section)
  })
}

function updateSite() {
  hideLegacyAdminHint()
  ensureNewsProduct()
}

updateSite()
const observer = new MutationObserver(updateSite)
observer.observe(document.documentElement, { childList: true, subtree: true })
