import { Link, useLocation } from 'react-router'

export default function ComingSoonPage() {
  const { pathname, search } = useLocation()
  return (
    <main className="grid min-h-svh place-content-center gap-4 px-6 text-center">
      <h1 className="font-display text-3xl font-bold">This world isn’t built yet</h1>
      <p className="text-muted">{pathname + search} arrives in a later phase.</p>
      <Link to="/" className="text-violet underline">Back to home</Link>
    </main>
  )
}
