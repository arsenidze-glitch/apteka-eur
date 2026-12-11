'use client'

import Link from 'next/link'
import { Check, Heart, Scale, ShoppingBag } from 'lucide-react'
import { type Product, money, productUrl } from '@/lib/pharmacy'
import { useShop } from './shop-state'

export function Packshot({ item, decorative = false }: { item: Product; decorative?: boolean }) {
  return <span className="packshot" role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : item.name} style={{ backgroundPosition: `${item.image % 3 * 50}% ${item.image >= 3 ? 100 : 0}%` }} />
}

export function ProductActions({ item }: { item: Product }) {
  const { cart, favorites, compare, change, toggleFavorite, toggleCompare } = useShop()
  const saved = favorites.includes(item.id)
  const comparing = compare.includes(item.id)
  const count = cart[item.id] ?? 0
  return <div className="product-actions"><button className="action" type="button" onClick={() => change(item.id, 1)}>{count ? <Check size={17} /> : <ShoppingBag size={17} />}{count ? `В корзине: ${count}` : 'В корзину'}</button><button className="icon-action" type="button" aria-label="В избранное" aria-pressed={saved} onClick={() => toggleFavorite(item.id)}><Heart size={19} /></button><button className="icon-action" type="button" aria-label="К сравнению" aria-pressed={comparing} onClick={() => toggleCompare(item.id)}><Scale size={19} /></button></div>
}

export function Price({ item }: { item: Product }) {
  return <span className="price"><strong>{money(item.price)}</strong>{item.old && <s>{money(item.old)}</s>}</span>
}

export function ProductCard({ item }: { item: Product }) {
  return <article className="product-card"><Link className="product-visual" href={productUrl(item)} aria-label={item.name}><Packshot item={item} decorative />{item.badge && <span className="product-badge">{item.badge}</span>}</Link><div className="product-copy"><small>{item.brand} · {item.size}</small><Link href={productUrl(item)}>{item.name}</Link><Price item={item} /><ProductActions item={item} /></div></article>
}

export function MiniProduct({ item }: { item: Product }) {
  return <Link className="mini-product" href={productUrl(item)}><Packshot item={item} decorative /><span><span className="mini-name">{item.name}</span><small>{item.brand} · {item.size}</small><Price item={item} /></span></Link>
}
