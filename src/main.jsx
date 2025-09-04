import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { FavoritesProvider } from './components/contexts/favorite.jsx'
import { CartProvider } from './components/contexts/cart.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <FavoritesProvider>
      <CartProvider>
         <App />
    </CartProvider>
    </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
)
