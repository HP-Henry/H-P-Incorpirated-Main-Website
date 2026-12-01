import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './style.css'
import './brand-normalizer.js'
import './workspace-enhancements.js'

class WebsiteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('H/P site failed to render:', error)
  }

  render() {
    if (this.state.failed) {
      return <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#f4f6fb', color: '#18233b', fontFamily: 'system-ui, sans-serif' }}><section style={{ maxWidth: 620, padding: 32, background: '#fff', border: '1px solid #e1e6f0', borderRadius: 16 }}><h1>H/P Incorpirated</h1><p>The page hit a rendering error. Refresh to try again.</p><button type="button" onClick={() => window.location.reload()}>Refresh</button></section></main>
    }
    return this.props.children
  }
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Missing #root element')

ReactDOM.createRoot(rootElement).render(<React.StrictMode><WebsiteErrorBoundary><App /></WebsiteErrorBoundary></React.StrictMode>)
