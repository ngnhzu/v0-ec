import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { CartProvider } from '@/lib/cart-context'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { Footer } from '@/components/footer'

export default function CheckoutPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CartDrawer />
        <main className="pt-24 pb-12">
          <CheckoutForm />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
