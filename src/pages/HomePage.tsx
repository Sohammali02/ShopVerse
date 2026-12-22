import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import FeaturedProducts from '../components/home/FeaturedProducts'
import Trending from '../components/home/Trending'
import Editorial from '../components/home/Editorial'
import Footer from '../components/layout/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Trending />
      <Editorial />
      <Footer />
    </main>
  )
}
