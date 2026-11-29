import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './site-entry.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <App />
      <a className="employee-hub-launcher" href="employee.html">
        Employee workspace <span aria-hidden="true">↗</span>
      </a>
    </>
  </React.StrictMode>,
)
