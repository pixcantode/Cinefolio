
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import { MovieListsProvider } from "./context/MovieListsContext"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <MovieListsProvider>
          <App />
        </MovieListsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
