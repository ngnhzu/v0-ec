import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeaturedProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'

export function FeaturedProducts() {
  const featured = getFeaturedProducts()

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary font-semibold tracking-wider uppercase mb-2">
              Collector&apos;s Choice
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              FEATURED FINDS
            </h2>
          </div>
          <Button asChild variant="ghost" className="hidden sm:flex">
            <Link href="/shop?rarity=Rare">
              View All Rare
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              featured={index === 0}
            />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button asChild variant="outline" className="w-full">
            <Link href="/shop?rarity=Rare">
              View All Rare Finds
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
