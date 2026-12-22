import { useRef, useState } from 'react'
import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '../../types/product'
import { useShop } from '../../store/useShop'

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`

export default function ProductCard({ product: p }: { product: Product }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [added, setAdded] = useState(false)
  const liked = useShop((s) => s.wishlist.includes(p.id))
  const { addToCart, toggleWishlist } = useShop.getState()
  const off = Math.round((1 - p.price / p.originalPrice) * 100)

  function add() {
    addToCart(p.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const price = (
    <p>
      <b>{rupees(p.price)}</b> <s className="text-sm text-muted">{rupees(p.originalPrice)}</s>{' '}
      <span className="text-sm text-sky">{off}% off</span>
    </p>
  )
  const addButton = (
    <button onClick={add} className="w-full rounded-full bg-violet py-2 text-sm font-semibold text-space">
      {added ? 'Added ✓' : 'Add to Cart'}
    </button>
  )

  return (
    <article className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-4 transition hover:-translate-y-1 hover:border-violet/50">
      <div className="relative grid h-40 place-items-center overflow-hidden rounded-xl bg-linear-to-br from-violet/25 to-sky/10">
        <span className="text-6xl">{p.icon}</span>
        {/* Shows your own photo if public/products/<id>.jpg exists */}
        <img src={`/products/${p.id}.jpg`} alt={p.name} loading="lazy" className="absolute inset-0 size-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <button onClick={() => toggleWishlist(p.id)} aria-label="Toggle wishlist" aria-pressed={liked} className="absolute right-2 top-2 rounded-full bg-space/70 p-2">
          <Heart size={16} className={liked ? 'fill-violet text-violet' : ''} />
        </button>
      </div>
      <p className="text-xs text-muted">{p.category} · ★ {p.rating}</p>
      <h3 className="font-semibold"><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
      {price}
      <button onClick={() => dialog.current?.showModal()} className="text-sm text-muted underline">Quick View</button>
      {addButton}
      <dialog ref={dialog} className="m-auto w-80 rounded-2xl border border-line bg-surface p-6 text-ink backdrop:bg-black/70">
        <div className="space-y-3 text-center">
          <p className="text-7xl">{p.icon}</p>
          <h3 className="font-display text-xl">{p.name}</h3>
          <p className="text-muted">{p.category}, rated {p.rating} out of 5</p>
          {price}
          {addButton}
          <button onClick={() => dialog.current?.close()} className="text-sm text-muted">Close</button>
        </div>
      </dialog>
    </article>
  )
}
