import React, { startTransition } from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.jsx'
import './style/index.css'
import { liftLoader, pageReady } from './utils/loader'

pageReady().finally(() => {
  const root = ReactDOM.createRoot(document.getElementById('root'))
  // A transition builds the page in small steps, so the loading page keeps moving smoothly.
  startTransition(() => {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
  liftLoader()
})
