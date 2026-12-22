import { useRef, useState } from 'react'
import { products } from '../../data/products'
import type { Tag } from '../../types/product'
import ProductCard from '../products/ProductCard'

const tabs: Tag[] = ['Trending', 'New arrivals', 'Best sellers', 'Deals']

export default function Trending() {
  const [tab, setTab] = useState<Tag>('Trending')
  const row = useRef<HTMLDivElement>(null)
  const scroll = (x: number) => row.current?.scrollBy({ left: x, behavior: 'smooth' })

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-4 font-display text-4xl font-bold">Trending now</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full border border-line px-4 py-2 text-sm ${t === tab ? 'bg-violet text-space' : ''}`}>{t}</button>
        ))}
        <button onClick={() => scroll(-280)} aria-label="Scroll left" className="ml-auto px-3">←</button>
        <button onClick={() => scroll(280)} aria-label="Scroll right" className="px-3">→</button>
      </div>
      <div ref={row} className="flex snap-x gap-4 overflow-x-auto py-2">
        {products.filter((p) => p.tags.includes(tab)).map((p) => (
          <div key={p.id} className="w-64 shrink-0 snap-start"><ProductCard product={p} /></div>
        ))}
      </div>
    </section>
  )
}
