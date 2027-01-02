import React from 'react'
import ReactDOM from 'react-dom/client'
import '../services/i18next'
import './tokens.css'
import './index.css'
import './shared.css'
import App from './App.jsx'
import { ThemeProvider } from './Components/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)
