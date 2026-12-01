import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import EmployeeHub from './EmployeeHubFixed.jsx'
import './employee-hub.css'
import './brand-normalizer.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EmployeeHub />
    <Analytics />
  </React.StrictMode>,
)
