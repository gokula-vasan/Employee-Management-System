import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// ✅ 1. Import Bootstrap CSS here
import 'bootstrap/dist/css/bootstrap.min.css'

// ✅ 2. Import Bootstrap JS Bundle here for interactive components
import 'bootstrap/dist/js/bootstrap.bundle.min'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)