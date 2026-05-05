import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2500,
          style: {
            background: 'rgba(15, 23, 42, 0.95)',
            border: '1px solid rgba(0, 245, 255, 0.2)',
            color: '#e2e8f0',
            backdropFilter: 'blur(12px)',
            borderRadius: '12px',
            fontFamily: 'DM Sans, sans-serif',
          },
          success: {
            iconTheme: { primary: '#00f5ff', secondary: '#030712' },
          },
        }}
      />
    </HelmetProvider>
  </React.StrictMode>
)
