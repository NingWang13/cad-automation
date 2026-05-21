import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

window.addEventListener('error', (e) => {
  if (e.message && e.message.includes('Unexpected token')) {
    e.preventDefault()
    console.warn('Caught external script error, ignoring')
  }
})

window.addEventListener('unhandledrejection', (e) => {
  if (e.reason && e.reason.message && e.reason.message.includes('Unexpected token')) {
    e.preventDefault()
    console.warn('Caught external promise rejection, ignoring')
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
