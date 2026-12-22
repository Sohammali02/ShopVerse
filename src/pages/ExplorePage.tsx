import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import ProductCard from '../components/products/ProductCard'
import { getProducts } from '../services/products'

const field = 'rounded-full border border-line bg-card px-4 py-2 text-sm'

export default function ExplorePage() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [category, setCategory] = useState('')
  const [maxPrice, setMaxPrice] = useState(10000)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('featured')
  const [limit, setLimit] = useState(6)
  const active = slug ?? category

  const list = getProducts()
    .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase()))
    .filter((p) => (!active || p.category.toLowerCase() === active) && p.price <= maxPrice && p.rating >= minRating)
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : sort === 'rating' ? b.rating - a.rating : 0))

  return (
    <main className="mx-auto min-h-svh max-w-7xl px-6 pb-20 pt-28">
      <h1 className="mb-6 font-display text-4xl font-bold capitalize">{slug ?? 'Explore products'}</h1>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <input value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} placeholder="Search" aria-label="Search" className={field} />
        {!slug && (
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className={field}>
            <option value="">All categories</option>
            {[...new Set(getProducts().map((p) => p.category))].map((c) => <option key={c} value={c.toLowerCase()}>{c}</option>)}
          </select>
        )}
        <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} aria-label="Rating" className={field}>
          <option value={0}>Any rating</option>
          <option value={4.3}>4.3 and up</option>
          <option value={4.5}>4.5 and up</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className={field}>
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
        <label className="text-sm text-muted">
          Up to ₹{maxPrice.toLocaleString('en-IN')}{' '}
          <input type="range" min={1000} max={10000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        </label>
      </div>
      {list.length === 0 && <p className="text-muted">No products match. Try a different search or filter.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, limit).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {list.length > limit && (
        <button onClick={() => setLimit(limit + 6)} className="mx-auto mt-8 block rounded-full bg-violet px-6 py-2 font-semibold text-space">Load more</button>
      )}
    </main>
  )
}
