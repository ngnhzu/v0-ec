'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import type { Product } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  featured?: boolean
}

const rarityColors: Record<string, string> = {
  'Common': 'bg-muted text-muted-foreground',
  'Uncommon': 'bg-accent/20 text-accent',
  'Rare': 'bg-blue-500/20 text-blue-400',
  'Super Rare': 'bg-purple-500/20 text-purple-400',
  'Treasure Hunt': 'bg-primary/20 text-primary',
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <div className={cn(
      "group relative bg-card rounded-lg overflow-hidden border border-border transition-all hover:border-primary/50",
      featured && "md:col-span-2 md:row-span-2"
    )}>
      <Link href={`/product/${product.id}`} className="block">
        <div className={cn(
          "relative overflow-hidden bg-secondary",
          featured ? "aspect-square" : "aspect-[4/3]"
        )}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Rarity Badge */}
          <span className={cn(
            "absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded",
            rarityColors[product.rarity]
          )}>
            {product.rarity}
          </span>
          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <span className="text-muted-foreground font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-1">{product.series}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className={cn(
            "font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1",
            featured ? "text-lg" : "text-base"
          )}>
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <Button
            size="sm"
            variant="secondary"
            disabled={!product.inStock}
            onClick={(e) => {
              e.preventDefault()
              addItem(product)
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="sr-only">Add to cart</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
