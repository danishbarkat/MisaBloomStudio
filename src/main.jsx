import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SplashScreen />
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
