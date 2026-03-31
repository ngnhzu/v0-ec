import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { CartProvider } from '@/lib/cart-context'
import { ProductDetails } from '@/components/product/product-details'
import { RelatedProducts } from '@/components/product/related-products'
import { Footer } from '@/components/footer'
import { getProductById, products } from '@/lib/products'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <CartDrawer />
        <main className="pt-24 pb-12">
          <ProductDetails product={product} />
          <RelatedProducts currentProductId={product.id} series={product.series} />
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}
