import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import './brand-normalizer.js'
import './workspace-enhancements.js'

const rootElement = document.getElementById('root')

class WebsiteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('H/P website render error:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'system-ui, sans-serif', background: '#f4f6fb', color: '#18233b' }}>
          <section style={{ maxWidth: '620px', margin: '24px', padding: '32px', background: '#fff', border: '1px solid #e1e6f0', borderRadius: '16px' }}>
            <h1>H/P Incorpirated</h1>
            <p>The website could not render. Please refresh the page.</p>
            <button type="button" onClick={() => window.location.reload()} style={{ padding: '10px 14px', borderRadius: '8px', border: 0, background: '#315ee8', color: '#fff', cursor: 'pointer' }}>Refresh</button>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

if (!rootElement) {
  throw new Error('Missing #root element')
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <WebsiteErrorBoundary>
      <App />
    </WebsiteErrorBoundary>
  </React.StrictMode>,
)
