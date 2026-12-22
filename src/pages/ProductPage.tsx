import { useState } from 'react'
import { Link, useParams } from 'react-router'
import ProductCard from '../components/products/ProductCard'
import { getProduct, getProducts } from '../services/products'
import { useShop } from '../store/useShop'

export default function ProductPage() {
  const product = getProduct(Number(useParams().id))
  const [qty, setQty] = useState(1)
  const [message, setMessage] = useState('')
  if (!product) return <main className="px-6 pt-32">Product not found. <Link to="/explore" className="text-violet underline">Explore products</Link></main>
  const related = getProducts().filter((p) => p.id !== product.id && p.category === product.category)

  function add() {
    for (let i = 0; i < qty; i++) useShop.getState().addToCart(product!.id)
    setMessage(`Added ${qty} to cart`)
  }

  return (
    <main className="mx-auto max-w-6xl px-6 pb-20 pt-28">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid h-96 place-items-center rounded-3xl bg-linear-to-br from-violet/30 to-sky/10 text-9xl">{product.icon}</div>
        <div className="space-y-4">
          <h1 className="font-display text-4xl font-bold">{product.name}</h1>
          <p className="text-muted">{product.category} · ★ {product.rating}</p>
          <p className="text-2xl">₹{product.price.toLocaleString('en-IN')} <s className="text-base text-muted">₹{product.originalPrice.toLocaleString('en-IN')}</s></p>
          <p className="text-muted">A sample product in the ShopVerse {product.category} collection.</p>
          <label className="block">Quantity <input type="number" min={1} max={10} value={qty} onChange={(e) => setQty(Math.min(10, Math.max(1, Math.floor(Number(e.target.value)))))} className="ml-2 w-20 rounded-lg border border-line bg-card px-3 py-1" /></label>
          <button onClick={add} className="rounded-full bg-violet px-8 py-3 font-semibold text-space">Add to Cart</button>
          <p role="status" className="text-sky">{message}</p>
        </div>
      </div>
      {related.length > 0 && <h2 className="mb-4 mt-16 font-display text-2xl">Related products</h2>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </main>
  )
}
