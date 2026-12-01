import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import PersonalPortal from './PersonalPortal.jsx'
import './employee-hub.css'
import './personal-portal.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <PersonalPortal />
      <Analytics />
    </>
  </React.StrictMode>,
)
