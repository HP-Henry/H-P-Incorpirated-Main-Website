import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import PersonalPortal from './PersonalPortal.jsx'
import PersonalEnhancements from './PersonalEnhancements.jsx'
import './employee-hub.css'
import './personal-portal.css'
import './product-extras.css'
import './brand-normalizer.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PersonalPortal />
    <PersonalEnhancements />
    <Analytics />
  </React.StrictMode>,
)
