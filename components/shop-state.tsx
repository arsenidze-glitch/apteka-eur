'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

type Shop = {
  cart: Record<string, number>; favorites: string[]; compare: string[]; recent: string[];
  change: (id: string, delta: number) => void; toggleFavorite: (id: string) => void;
  toggleCompare: (id: string) => void; view: (id: string) => void; clear: () => void;
  ready: boolean;
}
const ShopContext = createContext<Shop | null>(null)
const toggle = (values: string[], id: string) => values.includes(id) ? values.filter(value => value !== id) : [...values, id]

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [favorites, setFavorites] = useState<string[]>([])
  const [compare, setCompare] = useState<string[]>([])
  const [recent, setRecent] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  const change = (id: string, delta: number) => setCart(previous => {
    const next = { ...previous }
    const quantity = Math.min(99, (next[id] ?? 0) + delta)
    if (quantity > 0) next[id] = quantity
    else delete next[id]
    return next
  })
  return <ShopContext.Provider value={{ cart, favorites, compare, recent, ready, change,
    toggleFavorite: id => setFavorites(values => toggle(values, id)),
    toggleCompare: id => setCompare(values => toggle(values, id)),
    view: id => setRecent(values => values[0] === id ? values : [id, ...values.filter(value => value !== id)].slice(0, 4)),
    clear: () => setCart({}) }}>{children}</ShopContext.Provider>
}

export function useShop() {
  const shop = useContext(ShopContext)
  if (!shop) throw new Error('ShopProvider is missing')
  return shop
}
