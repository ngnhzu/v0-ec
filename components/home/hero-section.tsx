import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-cars.jpg"
          alt="Hot Wheels Collection"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <p className="text-primary font-semibold tracking-wider uppercase mb-4">
            New 2024 Collection
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight">
            <span className="text-balance">COLLECT THE LEGEND</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Discover rare finds, super treasure hunts, and the latest releases. 
            Your ultimate destination for Hot Wheels collecting.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="font-semibold">
              <Link href="/shop">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/shop?series=Super%20Treasure%20Hunt">
                View Treasure Hunts
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
            <div>
              <p className="text-3xl font-bold text-foreground">500+</p>
              <p className="text-sm text-muted-foreground">Models Available</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">50+</p>
              <p className="text-sm text-muted-foreground">Series</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">24hr</p>
              <p className="text-sm text-muted-foreground">Shipping</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
