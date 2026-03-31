import { products } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

interface RelatedProductsProps {
  currentProductId: string
  series: string
}

export function RelatedProducts({ currentProductId, series }: RelatedProductsProps) {
  const related = products
    .filter(p => p.id !== currentProductId && p.series === series)
    .slice(0, 4)

  if (related.length === 0) {
    // If no products in same series, show other products
    const others = products
      .filter(p => p.id !== currentProductId)
      .slice(0, 4)

    if (others.length === 0) return null

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">
          YOU MAY ALSO LIKE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {others.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      <h2 className="font-display text-2xl font-bold text-foreground mb-8">
        MORE FROM {series.toUpperCase()}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
