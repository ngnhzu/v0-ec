'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronLeft, CreditCard, Lock, Truck } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

export function CheckoutForm() {
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  const shipping = totalPrice >= 50 ? 0 : 5.99
  const tax = totalPrice * 0.08
  const total = totalPrice + shipping + tax

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate checkout processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    clearCart()
    router.push('/checkout/success')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="font-display text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">Add some awesome Hot Wheels to your cart first!</p>
        <Button asChild>
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link 
        href="/shop" 
        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ChevronLeft className="h-4 w-4" />
        Continue Shopping
      </Link>

      <h1 className="font-display text-3xl font-bold text-foreground mb-8">CHECKOUT</h1>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-semibold text-foreground text-lg mb-4">Contact Information</h2>
            <FieldGroup>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input 
                  type="email" 
                  placeholder="your@email.com" 
                  required 
                  className="bg-secondary border-border"
                />
              </Field>
            </FieldGroup>
          </div>

          {/* Shipping */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              Shipping Address
            </h2>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>First Name</FieldLabel>
                  <Input 
                    placeholder="John" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
                <Field>
                  <FieldLabel>Last Name</FieldLabel>
                  <Input 
                    placeholder="Doe" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel>Address</FieldLabel>
                <Input 
                  placeholder="123 Main St" 
                  required 
                  className="bg-secondary border-border"
                />
              </Field>
              <Field>
                <FieldLabel>Apartment, suite, etc. (optional)</FieldLabel>
                <Input 
                  placeholder="Apt 4B" 
                  className="bg-secondary border-border"
                />
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel>City</FieldLabel>
                  <Input 
                    placeholder="New York" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
                <Field>
                  <FieldLabel>State</FieldLabel>
                  <Input 
                    placeholder="NY" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
                <Field>
                  <FieldLabel>ZIP Code</FieldLabel>
                  <Input 
                    placeholder="10001" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
              </div>
            </FieldGroup>
          </div>

          {/* Payment */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Payment
            </h2>
            <FieldGroup>
              <Field>
                <FieldLabel>Card Number</FieldLabel>
                <Input 
                  placeholder="4242 4242 4242 4242" 
                  required 
                  className="bg-secondary border-border"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>Expiry Date</FieldLabel>
                  <Input 
                    placeholder="MM/YY" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
                <Field>
                  <FieldLabel>CVC</FieldLabel>
                  <Input 
                    placeholder="123" 
                    required 
                    className="bg-secondary border-border"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel>Name on Card</FieldLabel>
                <Input 
                  placeholder="John Doe" 
                  required 
                  className="bg-secondary border-border"
                />
              </Field>
            </FieldGroup>
          </div>

          <Button 
            type="submit" 
            size="lg" 
            className="w-full" 
            disabled={isProcessing}
          >
            {isProcessing ? (
              'Processing...'
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                Pay ${total.toFixed(2)}
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Your payment information is secure. This is a demo store.
          </p>
        </form>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-semibold text-foreground text-lg mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4">
                  <div className="relative w-16 h-16 rounded overflow-hidden bg-secondary flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -top-1 -right-1 bg-foreground text-background text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                      {quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{product.series}</p>
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span className="text-foreground">${tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between text-lg font-bold">
              <span className="text-foreground">Total</span>
              <span className="text-foreground">${total.toFixed(2)}</span>
            </div>

            {totalPrice < 50 && (
              <p className="mt-4 text-xs text-muted-foreground bg-secondary/50 p-3 rounded">
                Add ${(50 - totalPrice).toFixed(2)} more to qualify for free shipping!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
