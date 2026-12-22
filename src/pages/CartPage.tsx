import { Link } from 'react-router'
import { getProducts } from '../services/products'
import { useShop } from '../store/useShop'

export default function CartPage() {
  const cart = useShop((s) => s.cart)
  const setQuantity = useShop((s) => s.setQuantity)
  const items = getProducts().filter((p) => cart[p.id])
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0)

  return (
    <main className="mx-auto min-h-svh max-w-3xl px-6 pb-20 pt-28">
      <h1 className="mb-6 font-display text-4xl font-bold">Your cart</h1>
      {items.length === 0 && <p className="text-muted">Your cart is empty. <Link to="/explore" className="text-violet underline">Explore products</Link></p>}
      {items.map((p) => (
        <div key={p.id} className="mb-3 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-card p-4">
          <span className="text-4xl">{p.icon}</span>
          <Link to={`/product/${p.id}`} className="flex-1">{p.name}<br /><b>₹{(p.price * cart[p.id]).toLocaleString('en-IN')}</b></Link>
          <button onClick={() => setQuantity(p.id, cart[p.id] - 1)} aria-label="Decrease quantity" className="px-3">−</button>
          <span>{cart[p.id]}</span>
          <button onClick={() => setQuantity(p.id, cart[p.id] + 1)} aria-label="Increase quantity" className="px-3">+</button>
          <button onClick={() => setQuantity(p.id, 0)} className="text-sm text-muted underline">Remove</button>
        </div>
      ))}
      {items.length > 0 && <p className="mt-6 text-right text-2xl">Total: ₹{total.toLocaleString('en-IN')}<span className="block text-sm text-muted">Checkout needs a backend and is not available yet.</span></p>}
    </main>
  )
}
