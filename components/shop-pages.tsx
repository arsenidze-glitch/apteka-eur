'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, ChevronRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { categories, categoryUrl, money, products, productUrl, type Product } from '@/lib/pharmacy'
import { MiniProduct, Packshot, Price, ProductActions, ProductCard } from './product-ui'
import { useShop } from './shop-state'

export function PageFrame({ title, children, catalog = false, parent }: { title: string; children: React.ReactNode; catalog?: boolean; parent?: { title: string; href: string } }) {
  return <main className="wrap subpage"><nav aria-label="Хлебные крошки" className="breadcrumbs"><Link href="/">Главная</Link><ChevronRight size={14} />{catalog && <><Link href="/catalog">Каталог</Link><ChevronRight size={14} /></>}{parent && <><Link href={parent.href}>{parent.title}</Link><ChevronRight size={14} /></>}<span aria-current="page">{title}</span></nav>{children}</main>
}

function Empty({ title, copy }: { title: string; copy: string }) {
  return <div className="empty"><ShoppingBag size={25} /><h2>{title}</h2><p>{copy}</p><Link href="/catalog" className="action">Перейти в каталог <ArrowRight size={17} /></Link></div>
}

export function Catalog({ section, q = '', view, sub }: { section?: string; q?: string; view?: string; sub?: string }) {
  const [sort, setSort] = useState('featured')
  const category = categories.find(item => item.id === section)
  const title = q ? `Поиск: «${q}»` : sub || category?.name || (view === 'sale' ? 'Акции' : view === 'new' ? 'Новинки' : 'Каталог товаров')
  const query = q.trim().toLowerCase()
  const list = products.filter(item => (!category || item.category === category.id) && (!sub || item.sub === sub) && (view !== 'sale' || item.old) && (view !== 'new' || item.badge === 'Новинка') && (!query || `${item.name} ${item.brand} ${item.size} ${item.sub}`.toLowerCase().includes(query)))
  if (sort !== 'featured') list.sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price)
  return <PageFrame title={title} catalog={!!category}><h1>{title}</h1><div className="catalog-layout"><aside className="filters" aria-label="Категории каталога"><h2>Категории</h2><Link href="/catalog" aria-current={!category && !view && !q ? 'page' : undefined}>Все товары</Link>{categories.map(item => <Link key={item.id} href={categoryUrl(item.id)} aria-current={category?.id === item.id ? 'page' : undefined}>{item.name}</Link>)}<Link href="/catalog?view=sale" aria-current={view === 'sale' ? 'page' : undefined}>Акции</Link><Link href="/catalog?view=new" aria-current={view === 'new' ? 'page' : undefined}>Новинки</Link></aside><div className="catalog-main"><div className="catalog-bar"><span>Найдено товаров: {list.length}</span><select aria-label="Сортировка" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option></select></div>{list.length ? <div className="product-grid">{list.map(item => <ProductCard key={item.id} item={item} />)}</div> : <Empty title="Ничего не найдено" copy="Попробуйте изменить запрос или выбрать другую категорию." />}</div></div></PageFrame>
}

export function ProductDetail({ item }: { item: Product }) {
  const { view } = useShop()
  useEffect(() => { view(item.id) }, [item.id, view])
  const group = categories.find(category => category.id === item.category)!
  return <PageFrame title={item.name} catalog parent={{ title: group.name, href: categoryUrl(group.id) }}><div className="detail"><div className="detail-image"><Packshot item={item} /></div><div className="detail-copy"><div className="eyebrow">{item.brand}</div><h1>{item.name}</h1><p>{item.size} · {item.sub}</p><Price item={item} /><ProductActions item={item} /><p>Демонстрационный товар. Упаковка и характеристики приведены для примера.</p><Link href="/delivery" className="text-link">Оплата и доставка <ArrowRight size={16} /></Link></div></div><section className="block"><div className="section-heading"><h2>Другие товары</h2></div><div className="product-grid">{products.filter(product => product.id !== item.id).slice(0, 4).map(product => <ProductCard key={product.id} item={product} />)}</div></section></PageFrame>
}

export function Collection({ type }: { type: 'favorites' | 'compare' }) {
  const shop = useShop()
  const title = type === 'favorites' ? 'Избранное' : 'Сравнение товаров'
  const list = products.filter(item => shop[type].includes(item.id))
  return <PageFrame title={title}><h1>{title}</h1>{!list.length ? <Empty title="Список пока пуст" copy="Добавьте товары из каталога или с карточки товара." /> : type === 'favorites' ? <div className="product-grid">{list.map(item => <ProductCard key={item.id} item={item} />)}</div> : <div className="compare-wrap"><table className="compare-table"><thead><tr><th scope="col">Характеристика</th>{list.map(item => <th scope="col" key={item.id}><Link href={productUrl(item)}><Packshot item={item} decorative />{item.name}</Link></th>)}</tr></thead><tbody><tr><th scope="row">Бренд</th>{list.map(item => <td key={item.id}>{item.brand}</td>)}</tr><tr><th scope="row">Формат</th>{list.map(item => <td key={item.id}>{item.size}</td>)}</tr><tr><th scope="row">Цена</th>{list.map(item => <td key={item.id}>{money(item.price)}</td>)}</tr><tr><th scope="row">Действия</th>{list.map(item => <td key={item.id}><ProductActions item={item} /></td>)}</tr></tbody></table></div>}</PageFrame>
}

export function Basket({ checkout }: { checkout?: boolean }) {
  const { cart, change, clear } = useShop()
  const [complete, setComplete] = useState(false)
  const list = products.filter(item => cart[item.id])
  const total = list.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const title = checkout ? 'Оформление заказа' : 'Корзина'
  return <PageFrame title={title} parent={checkout ? { title: 'Корзина', href: '/cart' } : undefined}><h1>{title}</h1>{complete ? <div className="empty" role="status"><h2>Демонстрация завершена</h2><p>Заказ не отправлен, оплата не списана.</p><Link className="action" href="/catalog">Вернуться в каталог</Link></div> : list.length === 0 ? <Empty title="Корзина пока пуста" copy="Выберите товары в каталоге, чтобы продолжить." /> : <div className="cart-layout">{checkout ? <form className="info-panel" id="demo-checkout" onSubmit={event => { event.preventDefault(); setComplete(true); clear() }}><h2>Демонстрационное оформление</h2><p>Укажите способ доставки и оплаты. Личные данные не требуются и никуда не отправляются.</p><label>Способ доставки<select defaultValue="branch"><option value="branch">В отделение</option><option value="courier">Курьером</option></select></label><label>Способ оплаты<select defaultValue="receipt"><option value="receipt">При получении</option><option value="online">Онлайн (демо)</option></select></label></form> : <div className="cart-lines">{list.map(item => <div className="cart-line" key={item.id}><MiniProduct item={item} /><div className="quantity"><button type="button" className="icon-action" aria-label={`Уменьшить: ${item.name}`} onClick={() => change(item.id, -1)}><Minus size={16} /></button><output aria-label={`Количество: ${item.name}`}>{cart[item.id]}</output><button type="button" className="icon-action" aria-label={`Увеличить: ${item.name}`} onClick={() => change(item.id, 1)}><Plus size={16} /></button><button type="button" className="icon-action" aria-label={`Удалить: ${item.name}`} onClick={() => change(item.id, -cart[item.id])}><Trash2 size={16} /></button></div></div>)}</div>}<aside className="summary"><h2>Ваш заказ</h2><p>Товаров: {Object.values(cart).reduce((a, b) => a + b, 0)}</p><strong>{money(total)}</strong>{checkout ? <button className="action" type="submit" form="demo-checkout">Завершить демозаказ</button> : <Link href="/checkout" className="action">Оформить заказ <ArrowRight size={17} /></Link>}</aside></div>}</PageFrame>
}

export const infoTitles = { delivery: 'Оплата и доставка', contacts: 'Контакты', blog: 'Блог', account: 'Личный кабинет' } as const
export function Info({ type }: { type: keyof typeof infoTitles }) {
  const title = infoTitles[type]
  return <PageFrame title={title}><h1>{title}</h1><section className="info-panel">{type === 'delivery' ? <><h2>Доставка по Украине</h2><p>В демонстрационном оформлении можно выбрать доставку в отделение или курьером.</p><details><summary>Как выбрать способ оплаты?</summary><p>На странице оформления заказа доступны варианты «При получении» и «Онлайн (демо)». Платёж не проводится.</p></details><details><summary>Где узнать стоимость доставки?</summary><p>Стоимость и сроки будут доступны после подключения службы доставки.</p></details></> : type === 'contacts' ? <><h2>Связь с Apteka EU</h2><p>apteka-eur.com.ua</p><p>Контактные данные и часы работы появятся после подключения магазина.</p><Link href="/delivery" className="text-link">Вопросы об оплате и доставке <ArrowRight size={16} /></Link></> : type === 'blog' ? <><h2>Полезное о покупках</h2><details><summary>Как сравнить товары в каталоге?</summary><p>Нажмите значок весов на карточках товаров. В разделе «Сравнение» можно увидеть их формат, бренд и цену рядом.</p></details><details><summary>Как собрать список покупок?</summary><p>Нажмите на сердце, чтобы добавить товар в избранное. Список доступен в шапке сайта в течение текущего просмотра.</p></details></> : <><h2>Профиль покупателя</h2><p>В демоверсии регистрация, вход и история заказов не подключены. Корзина и избранное доступны без аккаунта на время просмотра.</p><Link href="/favorites" className="text-link">Открыть избранное <ArrowRight size={16} /></Link></>}</section></PageFrame>
}
