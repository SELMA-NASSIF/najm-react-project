import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './NajmApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
