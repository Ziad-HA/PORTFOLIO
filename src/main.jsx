import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/syne/800.css'
import './index.css'
import App from './App.jsx'
import './compact.css'
import './motion.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
