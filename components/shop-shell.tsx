'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, ChevronDown, ChevronRight, Clock3, Grid2X2, Heart, Headphones, Leaf, Mail, Scale, Search, ShoppingBag, Truck, UserRound } from 'lucide-react'
import { categories, categoryUrl } from '@/lib/pharmacy'
import { useShop } from './shop-state'

const nav = [['/', 'Главная'], ['/delivery', 'Оплата и доставка'], ['/blog', 'Блог'], ['/contacts', 'Контакты']]

export function Logo() {
  return <Link className="brand" href="/" aria-label="Apteka EU — главная"><span className="brand-mark"><Leaf size={23} strokeWidth={2} /></span><span>Apteka <b>EU</b><small>ЕВРОПЕЙСКАЯ АПТЕКА</small></span></Link>
}

export function ShopHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { cart, favorites, compare, ready } = useShop()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>(categories[0].id)
  const [search, setSearch] = useState('')
  useEffect(() => { setOpen(false) }, [pathname])
  const selected = categories.find(category => category.id === active) ?? categories[0]
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = search.trim()
    setOpen(false)
    router.push(value ? `/catalog?q=${encodeURIComponent(value)}` : '/catalog')
  }
  const actions = [
    { url: '/account', label: 'Кабинет', Icon: UserRound },
    { url: '/favorites', label: 'Избранное', Icon: Heart, count: favorites.length },
    { url: '/compare', label: 'Сравнение', Icon: Scale, count: compare.length },
    { url: '/cart', label: 'Корзина', Icon: ShoppingBag, count: Object.values(cart).reduce((a, b) => a + b, 0) },
  ]
  return <header className="site-head" data-ready={ready} onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('catalog-trigger')?.focus() } }}>
    <div className="utility"><div className="wrap utility-inner"><Link href="/contacts"><Mail size={14} /> Контакты и поддержка</Link><Link href="/delivery"><Truck size={15} /> Доставка по Украине</Link><span><Clock3 size={14} /> Онлайн-витрина</span></div></div>
    <div className="wrap masthead"><Logo /><nav className="main-nav" aria-label="Основная навигация">{nav.map(([url, label]) => <Link key={url} href={url} aria-current={pathname === url ? 'page' : undefined}>{label}</Link>)}</nav><div className="quick-actions">{actions.map(({ url, label, Icon, count }) => <Link href={url} key={url} aria-label={count ? `${label}: ${count}` : label}><span><Icon size={21} strokeWidth={1.7} />{!!count && <i>{count}</i>}</span><small>{label}</small></Link>)}</div></div>
    <div className="wrap tool-row">
      <div className="catalog-menu"><button id="catalog-trigger" type="button" className="action catalog-trigger" aria-expanded={open} aria-controls="category-menu" onClick={() => setOpen(!open)}><Grid2X2 size={18} /> Все категории <ChevronDown className="push" size={16} /></button>
      {open && <div id="category-menu" className="mega"><div className="mega-list">{categories.map(category => <button key={category.id} type="button" onMouseEnter={() => setActive(category.id)} onFocus={() => setActive(category.id)} onClick={() => setActive(category.id)} aria-pressed={active === category.id}>{category.name}<ChevronRight size={15} /></button>)}</div><div className="mega-links"><strong>{selected.name}</strong>{selected.items.map(sub => <Link key={sub} href={categoryUrl(selected.id, sub)} onClick={() => setOpen(false)}>{sub}</Link>)}<Link className="text-link" href={categoryUrl(selected.id)} onClick={() => setOpen(false)}>Весь раздел <ArrowRight size={16} /></Link></div></div>}</div>
      <form className="search" onSubmit={submit} role="search"><Search size={20} /><input aria-label="Поиск товаров" placeholder="Поиск по названию товара или бренду" value={search} onChange={event => setSearch(event.target.value)} /><button className="action" type="submit">Найти</button></form>
      <Link className="help-link" href="/contacts"><span><Headphones size={21} /></span><div><b>Нужна помощь?</b><small>Связаться с нами</small></div></Link>
    </div>
  </header>
}

export function ShopFooter() {
  return <footer className="site-footer"><div className="wrap footer-grid"><div><Logo /><p>Товары для здоровья и ежедневного ухода.</p></div><div><b>Покупателям</b><Link href="/catalog">Каталог</Link><Link href="/delivery">Оплата и доставка</Link><Link href="/contacts">Контакты</Link></div><div><b>О магазине</b><Link href="/blog">Блог</Link><Link href="/account">Личный кабинет</Link><Link href="/favorites">Избранное</Link></div><div><b>Apteka EU</b><span>apteka-eur.com.ua</span><span>Демонстрационная витрина</span></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Apteka EU</span><span>Цены и наличие приведены для примера.</span></div></footer>
}
