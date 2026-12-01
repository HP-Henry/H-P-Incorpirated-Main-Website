import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import EmployeeHub from './EmployeeHub.jsx'
import './employee-hub.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <EmployeeHub />
      <Analytics />
    </>
  </React.StrictMode>,
)
