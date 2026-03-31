import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { CartProvider } from '@/lib/cart-context'
import { HeroSection } from '@/components/home/hero-section'
import { FeaturedProducts } from '@/components/home/featured-products'
import { CollectionGrid } from '@/components/home/collection-grid'
import { Newsletter } from '@/components/home/newsletter'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CartDrawer />
        <main>
          <HeroSection />
          <FeaturedProducts />
          <CollectionGrid />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
