import { Route, Routes, useLocation } from 'react-router'
import Navbar from './components/navigation/Navbar'
import Categories from './components/home/Categories'
import Trending from './components/home/Trending'
import Editorial from './components/home/Editorial'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'
import ComingSoonPage from './pages/ComingSoonPage'

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <Navbar />
      {/* key resets page state when the address changes */}
      <Routes key={pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/categories" element={<main className="min-h-svh pt-10"><Categories /></main>} />
        <Route path="/categories/:slug" element={<ExplorePage />} />
        <Route path="/trending" element={<main className="min-h-svh pt-10"><Trending /></main>} />
        <Route path="/about" element={<main className="min-h-svh pt-10"><Editorial /></main>} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="*" element={<ComingSoonPage />} />
      </Routes>
    </>
  )
}
