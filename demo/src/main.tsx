import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@strawberry-code/zero-gravity-filedrop/dist/index.css'
import './index.css'
// import App from './App.tsx'
import SimpleTest from './SimpleTest.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SimpleTest />
  </StrictMode>,
)
