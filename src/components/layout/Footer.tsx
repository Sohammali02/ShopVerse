import { useState } from 'react'
import { Link } from 'react-router'

const links = ['About', 'Support', 'Contact', 'Privacy', 'Terms']

export default function Footer() {
  const [sent, setSent] = useState(false)
  return (
    <footer className="border-t border-line bg-surface px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">SHOPVERSE</p>
          <p className="text-muted">Shop beyond the ordinary.</p>
          <p className="mt-3 text-sm text-muted">Instagram · X · LinkedIn (coming soon)</p>
        </div>
        <nav className="flex flex-col gap-2 text-muted">
          {links.map((l) => <Link key={l} to={`/${l.toLowerCase()}`}>{l}</Link>)}
        </nav>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-3">
          <input type="email" required placeholder="Your email" aria-label="Email" className="w-full rounded-full border border-line bg-card px-4 py-2" />
          <button className="rounded-full bg-violet px-5 py-2 font-semibold text-space">Subscribe</button>
          {sent && <p className="text-sm text-muted">Demo only: your email was not saved.</p>}
        </form>
      </div>
    </footer>
  )
}
