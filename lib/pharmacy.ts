export const categories = [
  { id: 'vitamins', name: 'Витамины и добавки', items: ['Витамины', 'Минералы', 'Омега-3'] },
  { id: 'care', name: 'Дермокосметика', items: ['Уход за лицом', 'Уход за телом', 'Очищение'] },
  { id: 'devices', name: 'Медицинские приборы', items: ['Тонометры', 'Термометры'] },
  { id: 'family', name: 'Мама и малыш', items: ['Детский уход', 'Гигиена'] },
  { id: 'first-aid', name: 'Домашняя аптечка', items: ['Пластыри', 'Перевязочные средства'] },
] as const

export const products = [
  { id: 'vitamin-d3', name: 'Vitamin D3', size: '60 капсул', brand: 'Nordwell', category: 'vitamins', sub: 'Витамины', price: 459, old: 549, image: 0, badge: 'Хит' },
  { id: 'omega-3', name: 'Omega-3 Premium', size: '60 капсул', brand: 'Nordwell', category: 'vitamins', sub: 'Омега-3', price: 689, old: 799, image: 1 },
  { id: 'face-cream', name: 'Увлажняющий крем для лица', size: '50 мл', brand: 'Dermavia', category: 'care', sub: 'Уход за лицом', price: 525, old: 620, image: 2, badge: 'Новинка' },
  { id: 'monitor', name: 'Автоматический тонометр', size: 'Манжета в комплекте', brand: 'Mediline', category: 'devices', sub: 'Тонометры', price: 1390, image: 3 },
  { id: 'baby-wash', name: 'Мягкий гель для купания', size: '250 мл', brand: 'Petit Soin', category: 'family', sub: 'Детский уход', price: 365, image: 4, badge: 'Новинка' },
  { id: 'bandages', name: 'Гидроколлоидные пластыри', size: '10 шт.', brand: 'Mediline', category: 'first-aid', sub: 'Пластыри', price: 189, image: 5 },
]

export type Product = (typeof products)[number]
export const money = (value: number) => `${value.toLocaleString('uk-UA')} ₴`
export const productUrl = (item: Product) => `/product/${item.id}`
export const categoryUrl = (id: string, sub?: string) => `/catalog/${id}${sub ? `?sub=${encodeURIComponent(sub)}` : ''}`
