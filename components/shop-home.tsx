'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowDownRight, ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, HeartHandshake, Leaf, PackageCheck, Truck } from 'lucide-react'
import { categories, categoryUrl, products } from '@/lib/pharmacy'
import { MiniProduct, Packshot, ProductCard } from './product-ui'
import { useShop } from './shop-state'

const slides = [
  { eyebrow: 'ЕВРОПЕЙСКАЯ ОНЛАЙН-АПТЕКА', title: 'Забота о здоровье\nначинается здесь', description: 'Витамины, дермокосметика и товары для всей семьи — в одном месте.', url: '/catalog', button: 'Перейти в каталог' },
  { eyebrow: 'ВЫБОР APTEKA EU', title: 'Витамины на\nкаждый день', description: 'Выбирайте добавки по формату, составу и бренду.', url: '/catalog/vitamins', button: 'Смотреть витамины' },
  { eyebrow: 'ОБНОВИТЕ СВОЙ УХОД', title: 'Время позаботиться\nо себе', description: 'Откройте подборку для ежедневного ухода за кожей.', url: '/catalog/care', button: 'Смотреть уход' },
]
const groups = [
  { title: 'Последние поступления', tag: 'НОВИНКИ', items: [2, 4, 5], link: '/catalog?view=new' },
  { title: 'Популярные товары', tag: 'ВЫБОР ПОКУПАТЕЛЕЙ', items: [0, 1, 3], link: '/catalog' },
  { title: 'Выгодные предложения', tag: 'СПЕЦПРЕДЛОЖЕНИЯ', items: [1, 0, 2], link: '/catalog?view=sale' },
]

export function ShopHome() {
  const [slide, setSlide] = useState(0)
  const { recent } = useShop()
  const hero = slides[slide]
  return <main className="wrap home">
    <div className="hero-grid">
      <section className="hero" aria-label="Предложения магазина"><div className="hero-copy" aria-live="polite"><div className="eyebrow"><span />{hero.eyebrow}</div><h1>{hero.title}</h1><p>{hero.description}</p><Link className="action" href={hero.url}>{hero.button}<ArrowRight size={18} /></Link></div><div className="hero-controls"><div className="slide-dots">{slides.map((_, i) => <button key={i} type="button" aria-label={`Слайд ${i + 1}`} aria-pressed={slide === i} onClick={() => setSlide(i)} />)}</div><div className="slide-arrows"><button type="button" aria-label="Предыдущий слайд" onClick={() => setSlide((slide + slides.length - 1) % slides.length)}><ChevronLeft size={19} /></button><button type="button" aria-label="Следующий слайд" onClick={() => setSlide((slide + 1) % slides.length)}><ChevronRight size={19} /></button></div></div></section>
      <div className="promos"><Link className="promo promo-one" href="/catalog?view=sale"><span className="promo-label">СПЕЦПРЕДЛОЖЕНИЯ</span><strong>Выгодный<br />уход за кожей</strong><span className="promo-link">Смотреть акции <ArrowDownRight size={16} /></span></Link><Link className="promo promo-two" href="/catalog?view=new"><span className="promo-label">СВЕЖАЯ ПОДБОРКА</span><strong>Новинки<br />из Европы</strong><span className="promo-link">Смотреть новинки <ArrowDownRight size={16} /></span></Link></div>
    </div>
    <div className="benefits">{[[BadgeCheck, 'Европейские бренды', 'Витамины и ежедневный уход'], [Truck, 'Доставка по Украине', 'Подробности в разделе доставки'], [PackageCheck, 'Удобный каталог', 'Поиск и сравнение товаров'], [HeartHandshake, 'Поддержка покупателей', 'Ответы на частые вопросы']].map(([Icon, title, copy]) => { const Mark = Icon as typeof Truck; return <div key={String(title)}><span className="benefit-icon"><Mark size={23} strokeWidth={1.7} /></span><span><strong>{String(title)}</strong><small>{String(copy)}</small></span></div> })}</div>
    <div className="selection-grid">{groups.map(group => <section key={group.title} className="selection"><div className="eyebrow section-tag">{group.tag}</div><div className="selection-title"><h2>{group.title}</h2><Link href={group.link} aria-label={`Все: ${group.title}`}><ArrowRight size={20} /></Link></div>{group.items.map(index => <MiniProduct key={index} item={products[index]} />)}</section>)}</div>
    <section className="block"><div className="section-heading"><div><div className="eyebrow section-tag">УДОБНАЯ НАВИГАЦИЯ</div><h2>Популярные категории</h2></div><Link className="text-link" href="/catalog">Весь каталог <ArrowRight size={17} /></Link></div><div className="category-grid">{categories.map((category, index) => <Link className="category-tile" href={categoryUrl(category.id)} key={category.id}><Packshot item={products[[0, 2, 3, 4, 5][index]]} decorative /><strong>{category.name}</strong><ArrowRight size={16} /></Link>)}</div></section>
    <section className="block"><div className="section-heading"><div><div className="eyebrow section-tag">ПОДБОРКА APTEKA EU</div><h2>Рекомендуем посмотреть</h2></div><Link className="text-link" href="/catalog">В каталог <ArrowRight size={17} /></Link></div><div className="product-grid">{products.slice(0, 4).map(item => <ProductCard key={item.id} item={item} />)}</div></section>
    {recent.length > 0 && <section className="block"><div className="section-heading"><h2>Недавно просмотренные</h2></div><div className="product-grid">{recent.flatMap(id => products.filter(item => item.id === id)).map(item => <ProductCard key={item.id} item={item} />)}</div></section>}
    <section className="block"><div className="section-heading"><h2>Популярные бренды</h2></div><div className="brand-grid">{Array.from(new Set(products.map(item => item.brand))).map(brand => <Link key={brand} href={`/catalog?q=${encodeURIComponent(brand)}`}>{brand}</Link>)}</div></section>
    <div className="editorial"><section><Leaf size={25} /><h2>О магазине</h2><p>Apteka EU — витрина товаров для здоровья, ухода за кожей и домашней аптечки. Сравнивайте товары по цене и формату и добавляйте нужное в избранное.</p><Link className="text-link" href="/blog">Читать блог <ArrowRight size={17} /></Link></section><section><HeartHandshake size={25} /><h2>Отзывы покупателей</h2><p>В демоверсии пока нет опубликованных отзывов.</p><Link className="text-link" href="/contacts">Связаться с нами <ArrowRight size={17} /></Link></section></div>
  </main>
}
