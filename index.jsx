import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './style.css'

const rootElement = document.getElementById('root')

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
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f4f6fb', color: '#18233b', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
          <section style={{ maxWidth: 620, padding: 32, background: '#fff', border: '1px solid #e1e6f0', borderRadius: 16 }}>
            <h1>H/P Incorpirated</h1>
            <p>The page hit a rendering error. Your saved data and features are unchanged.</p>
            <button type="button" onClick={() => window.location.reload()} style={{ padding: '10px 14px', borderRadius: 8, border: 0, background: '#315ee8', color: '#fff', cursor: 'pointer' }}>Refresh</button>
          </section>
        </main>
      )
    }
    return this.props.children
  }
}

if (!rootElement) throw new Error('Missing #root element')

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <WebsiteErrorBoundary>
      <App />
    </WebsiteErrorBoundary>
  </React.StrictMode>,
)

// Keep optional DOM enhancements from preventing the React app from starting.
// They still run after the first paint, and failures are logged without blanking the site.
window.setTimeout(() => {
  import('./brand-normalizer.js').catch((error) => console.error('Brand enhancement failed:', error))
  import('./workspace-enhancements.js').catch((error) => console.error('Workspace enhancement failed:', error))
}, 0)
