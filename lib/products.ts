export interface Product {
  id: string
  name: string
  series: string
  year: number
  price: number
  originalPrice?: number
  image: string
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Super Rare' | 'Treasure Hunt'
  inStock: boolean
  description: string
  features: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: "'70 Dodge Charger R/T",
    series: 'Muscle Mania',
    year: 2024,
    price: 5.99,
    image: '/products/charger.jpg',
    rarity: 'Common',
    inStock: true,
    description: 'The iconic 1970 Dodge Charger R/T in stunning orange with black racing stripes. A must-have for muscle car enthusiasts.',
    features: ['Die-cast metal body', '1:64 scale', 'Real Riders wheels', 'Detailed interior']
  },
  {
    id: '2',
    name: 'Tesla Cybertruck',
    series: 'Factory Fresh',
    year: 2024,
    price: 7.99,
    image: '/products/cybertruck.jpg',
    rarity: 'Uncommon',
    inStock: true,
    description: 'The futuristic Tesla Cybertruck in brushed steel finish. Angular design captures the revolutionary spirit of this electric truck.',
    features: ['Die-cast metal body', '1:64 scale', 'Opening tailgate', 'Detailed wheels']
  },
  {
    id: '3',
    name: 'Porsche 911 GT3 RS',
    series: 'Porsche Series',
    year: 2024,
    price: 12.99,
    originalPrice: 15.99,
    image: '/products/porsche.jpg',
    rarity: 'Rare',
    inStock: true,
    description: 'The legendary Porsche 911 GT3 RS in Guards Red with carbon fiber accents. Track-ready performance in miniature.',
    features: ['Premium die-cast', '1:64 scale', 'Real Riders wheels', 'Opening hood']
  },
  {
    id: '4',
    name: "'67 Camaro Super Treasure Hunt",
    series: 'Super Treasure Hunt',
    year: 2024,
    price: 89.99,
    image: '/products/camaro-sth.jpg',
    rarity: 'Treasure Hunt',
    inStock: true,
    description: 'Extremely rare Super Treasure Hunt version of the classic 1967 Camaro. Features spectraflame paint and Real Riders wheels.',
    features: ['Spectraflame paint', 'Real Riders wheels', 'TH logo', 'Limited edition']
  },
  {
    id: '5',
    name: 'Lamborghini Countach LPI 800-4',
    series: 'Exotics',
    year: 2024,
    price: 8.99,
    image: '/products/countach.jpg',
    rarity: 'Uncommon',
    inStock: true,
    description: 'The modern revival of the legendary Countach. Hybrid supercar with retro-futuristic styling in Verde Medio green.',
    features: ['Die-cast metal body', '1:64 scale', 'Scissor doors detail', 'Premium wheels']
  },
  {
    id: '6',
    name: 'Ford GT40 MK II',
    series: 'Race Day',
    year: 2024,
    price: 6.99,
    image: '/products/gt40.jpg',
    rarity: 'Common',
    inStock: true,
    description: 'The Le Mans-winning Ford GT40 MK II in Gulf livery. Racing heritage captured in die-cast perfection.',
    features: ['Die-cast metal body', '1:64 scale', 'Gulf racing livery', 'Race number detail']
  },
  {
    id: '7',
    name: 'Nissan Skyline GT-R R34',
    series: 'Fast & Furious',
    year: 2024,
    price: 14.99,
    image: '/products/skyline.jpg',
    rarity: 'Rare',
    inStock: false,
    description: "Brian O'Conner's iconic Nissan Skyline GT-R R34 from 2 Fast 2 Furious. Bayside Blue with signature graphics.",
    features: ['Movie replica', '1:64 scale', 'Real Riders wheels', 'Licensed product']
  },
  {
    id: '8',
    name: 'McLaren F1 GTR',
    series: 'Car Culture',
    year: 2024,
    price: 11.99,
    image: '/products/mclaren.jpg',
    rarity: 'Rare',
    inStock: true,
    description: 'The ultimate road-legal race car. McLaren F1 GTR in Papaya Orange, paying homage to Bruce McLaren.',
    features: ['Premium die-cast', '1:64 scale', 'Real Riders wheels', 'Opening features']
  },
  {
    id: '9',
    name: 'Delorean Time Machine',
    series: 'Retro Entertainment',
    year: 2024,
    price: 9.99,
    image: '/products/delorean.jpg',
    rarity: 'Uncommon',
    inStock: true,
    description: 'Doc Brown\'s time-traveling DeLorean from Back to the Future. Complete with flux capacitor details.',
    features: ['Movie replica', '1:64 scale', 'Gull-wing doors', 'Time circuit details']
  },
  {
    id: '10',
    name: 'Batmobile (1966 TV Series)',
    series: 'Batman',
    year: 2024,
    price: 15.99,
    image: '/products/batmobile.jpg',
    rarity: 'Rare',
    inStock: true,
    description: 'The classic Batmobile from the 1966 Batman TV series. Atomic turbine-powered crime-fighting machine.',
    features: ['TV series replica', '1:64 scale', 'Flame detail', 'Bat insignia']
  },
  {
    id: '11',
    name: "'55 Chevy Bel Air Gasser",
    series: 'Drag Strip',
    year: 2024,
    price: 6.99,
    image: '/products/belair.jpg',
    rarity: 'Common',
    inStock: true,
    description: 'High-riding 1955 Chevy Bel Air Gasser ready for the quarter mile. Metallic blue with flame graphics.',
    features: ['Die-cast metal body', '1:64 scale', 'Raised suspension', 'Drag wheels']
  },
  {
    id: '12',
    name: 'Toyota AE86 Sprinter Trueno',
    series: 'Initial D',
    year: 2024,
    price: 13.99,
    image: '/products/ae86.jpg',
    rarity: 'Rare',
    inStock: true,
    description: 'The legendary drift king AE86 from Initial D. Panda color scheme with tofu shop details.',
    features: ['Anime replica', '1:64 scale', 'Real Riders wheels', 'Fujiwara Tofu Shop']
  }
]

export const series = [
  'All Series',
  'Muscle Mania',
  'Factory Fresh',
  'Porsche Series',
  'Super Treasure Hunt',
  'Exotics',
  'Race Day',
  'Fast & Furious',
  'Car Culture',
  'Retro Entertainment',
  'Batman',
  'Drag Strip',
  'Initial D'
]

export const rarities = [
  'All Rarities',
  'Common',
  'Uncommon',
  'Rare',
  'Super Rare',
  'Treasure Hunt'
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsBySeries(seriesName: string): Product[] {
  if (seriesName === 'All Series') return products
  return products.filter(p => p.series === seriesName)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.rarity === 'Rare' || p.rarity === 'Treasure Hunt').slice(0, 4)
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.year === 2024).slice(0, 4)
}
