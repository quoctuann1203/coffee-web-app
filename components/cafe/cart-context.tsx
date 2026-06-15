'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type CartItem = {
  lineId: string
  drinkId: string
  name: string
  image: string
  unitPrice: number
  qty: number
  size: string
  sugar: string
  ice: string
  toppings: string[]
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (item: Omit<CartItem, 'lineId'> & { lineId?: string }) => void
  updateQty: (lineId: string, delta: number) => void
  removeItem: (lineId: string) => void
  clear: () => void
  ready: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'nau-cart'

// Build a stable signature so identical customizations stack into one line.
function signature(item: { drinkId: string; size: string; sugar: string; ice: string; toppings: string[] }) {
  return [item.drinkId, item.size, item.sugar, item.ice, [...item.toppings].sort().join(',')].join('|')
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [ready, setReady] = useState(false)

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      // ignore malformed storage
    }
    setReady(true)
  }, [])

  // Persist whenever items change (after hydration).
  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore quota errors
    }
  }, [items, ready])

  function addItem(item: Omit<CartItem, 'lineId'> & { lineId?: string }) {
    setItems((prev) => {
      const sig = signature(item)
      const existing = prev.find((p) => signature(p) === sig)
      if (existing) {
        return prev.map((p) =>
          p.lineId === existing.lineId ? { ...p, qty: p.qty + item.qty } : p,
        )
      }
      const lineId = `${item.drinkId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      return [...prev, { ...item, lineId }]
    })
  }

  function updateQty(lineId: string, delta: number) {
    setItems((prev) =>
      prev
        .map((p) => (p.lineId === lineId ? { ...p, qty: p.qty + delta } : p))
        .filter((p) => p.qty > 0),
    )
  }

  function removeItem(lineId: string) {
    setItems((prev) => prev.filter((p) => p.lineId !== lineId))
  }

  function clear() {
    setItems([])
  }

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)
    return { items, count, subtotal, addItem, updateQty, removeItem, clear, ready }
  }, [items, ready])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
