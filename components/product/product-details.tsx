'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, Minus, Plus, ShoppingCart, Check, Truck, Shield, RotateCcw } from 'lucide-react'
import type { Product } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProductDetailsProps {
  product: Product
}

const rarityColors: Record<string, string> = {
  'Common': 'bg-muted text-muted-foreground',
  'Uncommon': 'bg-accent/20 text-accent',
  'Rare': 'bg-blue-500/20 text-blue-400',
  'Super Rare': 'bg-purple-500/20 text-purple-400',
  'Treasure Hunt': 'bg-primary/20 text-primary',
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link 
        href="/shop" 
        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-card border border-border">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          <Badge className={cn("absolute top-4 left-4", rarityColors[product.rarity])}>
            {product.rarity}
          </Badge>
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <span className="text-xl font-semibold text-muted-foreground">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="mb-4">
            <Link 
              href={`/shop?series=${encodeURIComponent(product.series)}`}
              className="text-sm text-primary hover:underline"
            >
              {product.series}
            </Link>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <Badge variant="destructive">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </Badge>
              </>
            )}
          </div>

          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="mb-8">
            <h3 className="font-semibold text-foreground mb-3">Features</h3>
            <ul className="grid grid-cols-2 gap-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Add to Cart */}
          {product.inStock && (
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={added}
              >
                {added ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Shipping Info */}
          <div className="bg-card border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-5 w-5 text-primary" />
              <span className="text-foreground">Free shipping on orders over $50</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-foreground">Authenticity guaranteed</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="h-5 w-5 text-primary" />
              <span className="text-foreground">30-day return policy</span>
            </div>
          </div>

          {/* Meta Info */}
          <div className="mt-8 pt-8 border-t border-border">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Year</dt>
                <dd className="font-medium text-foreground">{product.year}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Rarity</dt>
                <dd className="font-medium text-foreground">{product.rarity}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Series</dt>
                <dd className="font-medium text-foreground">{product.series}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">SKU</dt>
                <dd className="font-medium text-foreground">HW-{product.id.padStart(6, '0')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
