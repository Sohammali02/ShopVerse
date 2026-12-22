import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ShopState {
  cart: Record<number, number> // product id -> quantity
  wishlist: number[]
  addToCart: (id: number) => void
  toggleWishlist: (id: number) => void
  setQuantity: (id: number, qty: number) => void
}

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: {},
      wishlist: [],
      addToCart: (id) => set((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] ?? 0) + 1 } })),
      setQuantity: (id, qty) =>
        set((s) => {
          const cart = { ...s.cart }
          if (qty > 0) cart[id] = qty
          else delete cart[id]
          return { cart }
        }),
      toggleWishlist: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id) ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id],
        })),
    }),
    { name: 'shopverse' },
  ),
)
