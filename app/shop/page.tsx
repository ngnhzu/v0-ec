import { Suspense } from 'react'
import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { CartProvider } from '@/lib/cart-context'
import { ShopContent } from '@/components/shop/shop-content'
import { Footer } from '@/components/footer'

interface ShopPageProps {
  searchParams: Promise<{
    series?: string
    rarity?: string
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CartDrawer />
        <main>
          <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center">Loading...</div>}>
            <ShopContent 
              initialSeries={params.series} 
              initialRarity={params.rarity} 
            />
          </Suspense>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
