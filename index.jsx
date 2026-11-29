import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './site-entry.css'

function Site() {
  useEffect(() => {
    const routePortal = (event) => {
      const button = event.target.closest('button')
      if (!button) return
      const label = button.textContent.trim()
      const destination = label === 'Employee area' ? 'employee.html' : label === 'Accounts' ? 'accounts.html' : null
      if (!destination) return
      event.preventDefault()
      event.stopImmediatePropagation()
      window.location.assign(destination)
    }
    document.addEventListener('click', routePortal, true)
    return () => document.removeEventListener('click', routePortal, true)
  }, [])

  return <>
    <App />
    <nav className="site-quick-links" aria-label="Quick links">
      <a href="about.html">About H/P</a>
      <a href="accounts.html">Personal account</a>
      <a href="employee.html">Employee workspace <span aria-hidden="true">↗</span></a>
    </nav>
  </>
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Site /></React.StrictMode>,
)
