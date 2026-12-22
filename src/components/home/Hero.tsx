import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'

const Sneaker3D = lazy(() => import('./Sneaker3D'))

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden px-6 pb-10 pt-24">
      <div className="stars absolute inset-0 -z-10" />
      <div className="absolute -left-40 top-10 -z-10 size-[32rem] rounded-full bg-violet/20 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-sky/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl">
            SHOP BEYOND THE ORDINARY.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Discover a universe of possibilities. Experience the future of shopping with ShopVerse.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/categories" className="rounded-full bg-linear-to-r from-violet to-sky px-6 py-3 text-sm font-semibold text-space transition hover:shadow-[0_0_30px_rgb(167_139_250/0.5)]">
              ENTER THE UNIVERSE
            </Link>
            <Link to="/explore" className="rounded-full border border-line bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:border-violet">
              EXPLORE COLLECTION
            </Link>
          </div>
        </motion.div>

        <div className="h-[45svh] min-h-72 lg:h-[70svh]">
          <Suspense fallback={<div className="m-auto size-40 animate-pulse rounded-full bg-violet/20" />}>
            <Sneaker3D />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
