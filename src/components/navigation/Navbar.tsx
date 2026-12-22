import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useShop } from '../../store/useShop'

const links = [
  ['Home', '/'],
  ['Explore', '/explore'],
  ['Categories', '/categories'],
  ['Trending', '/trending'],
  ['About', '/about'],
]
const iconClass = 'relative rounded-full p-2 text-muted transition hover:bg-white/10 hover:text-ink'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const wishlistCount = useShop((s) => s.wishlist.length)
  const cartCount = useShop((s) => Object.values(s.cart).reduce((a, b) => a + b, 0))

  function handleSearch(e: FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/explore?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
  }

  const navLinks = links.map(([label, to]) => (
    <NavLink
      key={to}
      to={to}
      onClick={() => setMenuOpen(false)}
      className={({ isActive }) =>
        `rounded-full px-3 py-2 text-sm transition hover:text-ink ${isActive ? 'bg-white/10 text-ink' : 'text-muted'}`
      }
    >
      {label}
    </NavLink>
  ))

  const badge = (count: number) =>
    count > 0 && (
      <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-violet px-1 text-[10px] font-semibold text-space">
        {count}
      </span>
    )

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className="mx-auto max-w-7xl rounded-3xl border border-line bg-surface/60 px-4 py-2 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <Link to="/" className="font-display text-lg font-bold tracking-wider">SHOPVERSE</Link>
          <div className="hidden gap-1 lg:flex">{navLinks}</div>
          <div className="flex items-center">
            <button className={iconClass} aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
              <Search size={18} />
            </button>
            <Link className={iconClass} to="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`}>
              <Heart size={18} />{badge(wishlistCount)}
            </Link>
            <Link className={iconClass} to="/cart" aria-label={`Cart, ${cartCount} items`}>
              <ShoppingBag size={18} />{badge(cartCount)}
            </Link>
            <Link className={iconClass} to="/login" aria-label="Your account"><User size={18} /></Link>
            <button className={`${iconClass} lg:hidden`} aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <form onSubmit={handleSearch} className="py-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
              placeholder="Search products, then press Enter"
              className="w-full rounded-full border border-line bg-card px-4 py-2 text-sm"
            />
          </form>
        )}
        {menuOpen && <div className="flex flex-col py-2 lg:hidden">{navLinks}</div>}
      </nav>
    </header>
  )
}
