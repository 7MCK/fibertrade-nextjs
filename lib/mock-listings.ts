export type Listing = {
  title: string
  category: 'PET' | 'PP' | 'PA'
  color: string
  volume: string
  location: string
  price: string
  type: 'Listing' | 'RFQ'
  dtex: number
  cutLength: number
  profile: 'Solid' | 'Hollow' | 'Bi-component'
  colorGrade: 'White' | 'Black'
  origin: 'Virgin' | 'Semi-virgin' | 'Regenerated'
}

// SAMPLE / ILLUSTRATIVE DATA ONLY — mock marketplace listings for demonstration.
export const mockListings: Listing[] = [
  { title: 'PET staple fiber, virgin solid, spinning grade', category: 'PET', color: 'var(--pet)', volume: '300 t', location: 'Suzhou, CN', price: '€1,120 / t', type: 'Listing', dtex: 1.4, cutLength: 38, profile: 'Solid', colorGrade: 'White', origin: 'Virgin' },
  { title: 'rPET staple fiber, GRS certified, filling grade', category: 'PET', color: 'var(--pet)', volume: '180 t', location: 'Izmir, TR', price: '€1,010 / t', type: 'Listing', dtex: 6.0, cutLength: 64, profile: 'Hollow', colorGrade: 'White', origin: 'Regenerated' },
  { title: 'PET filament yarn, high tenacity, technical', category: 'PET', color: 'var(--pet)', volume: '60 t', location: 'Coimbatore, IN', price: '€1,360 / t', type: 'RFQ', dtex: 2.2, cutLength: 0, profile: 'Solid', colorGrade: 'Black', origin: 'Virgin' },
  { title: 'PET siliconized hollow fiber, hometextile', category: 'PET', color: 'var(--pet)', volume: '120 t', location: 'Ho Chi Minh City, VN', price: '€1,180 / t', type: 'Listing', dtex: 15.0, cutLength: 64, profile: 'Hollow', colorGrade: 'White', origin: 'Virgin' },
  { title: 'PP staple fiber, virgin mono, nonwoven', category: 'PP', color: 'var(--pp)', volume: '250 t', location: 'Rotterdam, NL', price: '€1,080 / t', type: 'Listing', dtex: 2.5, cutLength: 51, profile: 'Solid', colorGrade: 'White', origin: 'Virgin' },
  { title: 'PP staple fiber, hygiene grade, bi-component', category: 'PP', color: 'var(--pp)', volume: '90 t', location: 'Busan, KR', price: '€1,140 / t', type: 'Listing', dtex: 4.0, cutLength: 38, profile: 'Bi-component', colorGrade: 'White', origin: 'Virgin' },
  { title: 'rPP staple fiber, GRS certified, geotextile grade', category: 'PP', color: 'var(--pp)', volume: '150 t', location: 'Gdansk, PL', price: '€960 / t', type: 'Listing', dtex: 17.0, cutLength: 76, profile: 'Solid', colorGrade: 'Black', origin: 'Regenerated' },
  { title: 'PA6 staple fiber, carpet grade', category: 'PA', color: 'var(--pa)', volume: '70 t', location: 'Antwerp, BE', price: '€1,890 / t', type: 'Listing', dtex: 17.0, cutLength: 51, profile: 'Solid', colorGrade: 'White', origin: 'Virgin' },
  { title: 'PA66 staple fiber, high tenacity, technical', category: 'PA', color: 'var(--pa)', volume: '40 t', location: 'Milan, IT', price: '€2,150 / t', type: 'RFQ', dtex: 6.7, cutLength: 60, profile: 'Solid', colorGrade: 'Black', origin: 'Virgin' },
  { title: 'PA6 technical filament yarn, industrial spinning', category: 'PA', color: 'var(--pa)', volume: '25 t', location: 'Seoul, KR', price: '€2,340 / t', type: 'RFQ', dtex: 2.2, cutLength: 0, profile: 'Solid', colorGrade: 'White', origin: 'Virgin' },
]
