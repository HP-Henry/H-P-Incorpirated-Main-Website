import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

const rootElement = document.getElementById('root')

try {
  const storedAccounts = JSON.parse(localStorage.getItem('hp-accounts') || 'null')
  if (!Array.isArray(storedAccounts)) localStorage.removeItem('hp-accounts')
  const storedSession = JSON.parse(localStorage.getItem('hp-session') || 'null')
  if (storedSession && typeof storedSession !== 'object') localStorage.removeItem('hp-session')
  if (storedSession?.username === 'admin') {
    localStorage.setItem('hp-session', JSON.stringify({ ...storedSession, role: 'admin', department: 'Administration' }))
  }
  if (Array.isArray(storedAccounts)) {
    const repairedAccounts = storedAccounts.map((account) => account?.username === 'admin'
      ? { ...account, role: 'admin', department: 'Administration', rank: 10, maxAwardRank: 10, delegatedMaxRank: 10 }
      : account)
    localStorage.setItem('hp-accounts', JSON.stringify(repairedAccounts))
  }
} catch {
  localStorage.removeItem('hp-accounts')
  localStorage.removeItem('hp-session')
}

class WebsiteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('H/P website render error:', error)
  }

  render() {
    if (this.state.failed) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f4f6fb', color: '#18233b', fontFamily: 'system-ui, sans-serif' }}>
          <section style={{ maxWidth: 620, margin: 24, padding: 32, background: '#fff', border: '1px solid #e1e6f0', borderRadius: 16 }}>
            <h1>H/P Incorpirated</h1>
            <p>The saved browser data could not be loaded. Refresh to retry with clean account data.</p>
            <button type="button" onClick={() => { localStorage.removeItem('hp-accounts'); localStorage.removeItem('hp-session'); window.location.reload() }} style={{ padding: '10px 14px', borderRadius: 8, border: 0, background: '#315ee8', color: '#fff', cursor: 'pointer' }}>
              Reset local account data
            </button>
          </section>
        </main>
      )
    }
    return this.props.children
  }
}

async function start() {
  if (!rootElement) throw new Error('Missing #root element')

  try {
    const { default: App } = await import('./App.jsx')
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <WebsiteErrorBoundary>
          <App />
        </WebsiteErrorBoundary>
      </React.StrictMode>,
    )
  } catch (error) {
    console.error('H/P website startup error:', error)
    rootElement.innerHTML = '<main style="min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#f4f6fb;color:#18233b"><section style="max-width:620px;margin:24px;padding:32px;background:white;border:1px solid #e1e6f0;border-radius:16px"><h1>H/P Incorpirated</h1><p>The application could not start. Please reload the page.</p></section></main>'
  }
}

start()
