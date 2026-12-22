import { Link } from 'react-router'

const worlds = [
  ['Tech World', 'tech', '💻', 'from-sky/40'],
  ['Fashion World', 'fashion', '🧥', 'from-pink-500/40'],
  ['Sneaker Galaxy', 'sneakers', '👟', 'from-violet/50'],
  ['Home Universe', 'home', '🛋️', 'from-amber-500/30'],
  ['Beauty Dimension', 'beauty', '✨', 'from-rose-400/35'],
  ['Accessories Zone', 'accessories', '🕶️', 'from-emerald-400/30'],
]

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-8 font-display text-4xl font-bold">Explore worlds</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {worlds.map(([name, slug, icon, glow]) => (
          <Link key={slug} to={`/categories/${slug}`} className={`group flex h-48 items-end justify-between rounded-3xl border border-line bg-linear-to-br ${glow} to-card p-6 transition hover:border-white/30`}>
            <span className="font-display text-2xl">{name}</span>
            <span className="text-6xl transition group-hover:-translate-y-3 group-hover:rotate-12">{icon}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
