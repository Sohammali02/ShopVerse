export type Tag = 'Trending' | 'New arrivals' | 'Best sellers' | 'Deals'

export interface Product {
  id: number
  name: string
  category: string
  price: number
  originalPrice: number
  rating: number
  icon: string
  tags: Tag[]
}
