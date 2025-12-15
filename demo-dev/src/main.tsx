import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Import CSS directly from source
import '../../src/animations.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
