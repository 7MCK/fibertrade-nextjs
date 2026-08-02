export type PriceRow = {
  grade: string
  category: string
  unit: string
  price: string
  change: string
  up: boolean
  currency: string
}

// SAMPLE / ILLUSTRATIVE DATA ONLY — placeholder pricing structured so a live
// market-data feed can be wired in later. Not to be used for trading decisions.
export const samplePrices: PriceRow[] = [
  { grade: 'PET staple, virgin solid, 1.4 dtex', category: 'PET Fiber', unit: '/ tonne', price: '1,120', change: '+0.5%', up: true, currency: '€' },
  { grade: 'PET staple, hollow siliconized', category: 'PET Fiber', unit: '/ tonne', price: '1,180', change: '+0.2%', up: true, currency: '€' },
  { grade: 'rPET staple, GRS certified', category: 'PET Fiber', unit: '/ tonne', price: '1,010', change: '+1.1%', up: true, currency: '€' },
  { grade: 'PET filament yarn, high tenacity', category: 'PET Fiber', unit: '/ tonne', price: '1,360', change: '-0.3%', up: false, currency: '€' },
  { grade: 'PP staple, virgin mono, nonwoven grade', category: 'PP Fiber', unit: '/ tonne', price: '1,080', change: '+0.3%', up: true, currency: '€' },
  { grade: 'PP staple, hygiene grade', category: 'PP Fiber', unit: '/ tonne', price: '1,140', change: '-0.2%', up: false, currency: '€' },
  { grade: 'rPP staple, GRS certified', category: 'PP Fiber', unit: '/ tonne', price: '960', change: '+0.7%', up: true, currency: '€' },
  { grade: 'PA6 staple, carpet grade', category: 'PA Fiber', unit: '/ tonne', price: '1,890', change: '+0.4%', up: true, currency: '€' },
  { grade: 'PA66 staple, high tenacity', category: 'PA Fiber', unit: '/ tonne', price: '2,150', change: '+0.1%', up: true, currency: '€' },
  { grade: 'PA6 technical filament yarn', category: 'PA Fiber', unit: '/ tonne', price: '2,340', change: '-0.4%', up: false, currency: '€' },
]

export const indexCards = [
  { name: 'PET Fiber Index', value: '1,168.40', change: '+0.5%', up: true, accent: 'var(--pet)' },
  { name: 'PP Fiber Index', value: '1,062.90', change: '+0.3%', up: true, accent: 'var(--pp)' },
  { name: 'PA Fiber Index', value: '2,102.60', change: '+0.1%', up: true, accent: 'var(--pa)' },
]
