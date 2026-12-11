import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { ShopHeader, ShopFooter } from '@/components/shop-shell'
import { ShopProvider } from '@/components/shop-state'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-store' })

export const metadata: Metadata = {
  title: { default: 'Apteka EU — европейская онлайн-аптека', template: '%s | Apteka EU' },
  description: 'Витамины, дермокосметика, медицинские приборы и товары для всей семьи в каталоге Apteka EU.',
  icons: { icon: '/apteka.svg' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru" className={`${manrope.variable} bg-background`}><body className="font-sans antialiased"><ShopProvider><ShopHeader />{children}<ShopFooter /></ShopProvider></body></html>
}
