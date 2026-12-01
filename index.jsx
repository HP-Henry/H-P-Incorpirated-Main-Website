import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App from './App.jsx'
import './site-entry.css'
import './brand-normalizer.js'
import './legacy-site-enhancements.js'

class WebsiteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { console.error('H/P site failed to render:', error) }
  render() {
    if (this.state.error) return <main className="site-error"><div><span>H/P INCROPIRATED</span><h1>We hit a temporary problem.</h1><p>The page could not load correctly. Refresh to try again, or open the product directory.</p><a href="/">Refresh website</a></div></main>
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WebsiteErrorBoundary>
      <App />
    </WebsiteErrorBoundary>
    <Analytics />
  </React.StrictMode>,
)
