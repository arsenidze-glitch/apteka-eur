import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Basket, Catalog, Collection, Info, ProductDetail } from '@/components/shop-pages'
import { categories, products } from '@/lib/pharmacy'

const infoRoutes = { delivery: 'Оплата и доставка', contacts: 'Контакты', blog: 'Блог', account: 'Личный кабинет' } as const
const titles: Record<string, string> = { ...infoRoutes, catalog: 'Каталог товаров', cart: 'Корзина', checkout: 'Оформление заказа', favorites: 'Избранное', compare: 'Сравнение товаров' }
type Props = { params: Promise<{ route: string[] }>; searchParams: Promise<Record<string, string | string[] | undefined>> }
const string = (value: string | string[] | undefined, max: number) => typeof value === 'string' ? value.slice(0, max) : undefined

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [page, id] = (await params).route
  const title = (page === 'product' ? products.find(item => item.id === id)?.name : page === 'catalog' && id ? categories.find(item => item.id === id)?.name : Object.hasOwn(titles, page) ? titles[page] : undefined)
  return title ? { title } : {}
}

export default async function ShopRoute({ params, searchParams }: Props) {
  const [page, id, ...rest] = (await params).route
  if (rest.length) notFound()
  if (page === 'catalog') {
    const category = categories.find(item => item.id === id)
    if (id && !category) notFound()
    const query = await searchParams
    const sub = string(query.sub, 65)
    if (sub && !category?.items.some(item => item === sub)) notFound()
    return <Catalog section={id} sub={sub} q={string(query.q, 100)} view={string(query.view, 10)} />
  }
  if (page === 'product') {
    const item = products.find(product => product.id === id)
    if (!item) notFound()
    return <ProductDetail item={item} />
  }
  if (id) notFound()
  if (page === 'cart' || page === 'checkout') return <Basket key={page} checkout={page === 'checkout'} />
  if (page === 'favorites' || page === 'compare') return <Collection type={page} />
  if (Object.hasOwn(infoRoutes, page)) return <Info type={page as keyof typeof infoRoutes} />
  notFound()
}
