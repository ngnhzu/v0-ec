import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    name: 'Muscle Mania',
    description: 'Classic American power',
    image: '/products/charger.jpg',
    href: '/shop?series=Muscle%20Mania',
  },
  {
    name: 'Exotics',
    description: 'European supercars',
    image: '/products/countach.jpg',
    href: '/shop?series=Exotics',
  },
  {
    name: 'Race Day',
    description: 'Track-ready legends',
    image: '/products/gt40.jpg',
    href: '/shop?series=Race%20Day',
  },
  {
    name: 'Retro Entertainment',
    description: 'Screen icons',
    image: '/products/delorean.jpg',
    href: '/shop?series=Retro%20Entertainment',
  },
]

export function CollectionGrid() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold tracking-wider uppercase mb-2">
            Browse by
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            COLLECTIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              href={collection.href}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-card"
            >
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {collection.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {collection.description}
                </p>
                <div className="flex items-center gap-2 mt-3 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
