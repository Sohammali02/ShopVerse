import { Link } from 'react-router'
import ProductCard from '../components/products/ProductCard'
import { getProducts } from '../services/products'
import { useShop } from '../store/useShop'

export default function WishlistPage() {
  const wishlist = useShop((s) => s.wishlist)
  const items = getProducts().filter((p) => wishlist.includes(p.id))
  return (
    <main className="mx-auto min-h-svh max-w-7xl px-6 pb-20 pt-28">
      <h1 className="mb-6 font-display text-4xl font-bold">Your wishlist</h1>
      {items.length === 0 && <p className="text-muted">Nothing saved yet. <Link to="/explore" className="text-violet underline">Tap a heart on any product</Link></p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </main>
  )
}
