import { products } from '../data/products'

// Swap these for FastAPI calls later (they will become async)
export const getProducts = () => products
export const getProduct = (id: number) => products.find((p) => p.id === id)
