import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import and initialize theme manager
import themeManager from './utils/themeManager.js'

// Load saved theme or apply default theme
themeManager.loadSavedTheme()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
