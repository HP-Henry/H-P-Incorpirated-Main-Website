import React from 'react'
import ReactDOM from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App from './App.jsx'
import ProductExtras from './ProductExtras.jsx'
import './brand-normalizer.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <ProductExtras />
    <Analytics />
  </React.StrictMode>,
)
