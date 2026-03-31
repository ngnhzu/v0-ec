import Link from 'next/link'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { CartProvider } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'

export default function CheckoutSuccessPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CartDrawer />
        <main className="pt-24 pb-12">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">
              ORDER CONFIRMED!
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Thank you for your purchase! Your Hot Wheels are on their way to your collection.
            </p>

            <div className="bg-card border border-border rounded-lg p-6 mb-8 text-left">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">What&apos;s Next?</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>You&apos;ll receive an email confirmation shortly</li>
                    <li>We&apos;ll notify you when your order ships</li>
                    <li>Expected delivery: 3-5 business days</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/shop">
                  Continue Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/">
                  Back to Home
                </Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
