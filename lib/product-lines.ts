export type ProductLine = {
  slug: string
  name: string
  short: string
  tagline: string
  color: string
  description: string
  grades: string[]
  colors: string[]
  colorNote: string
  matting: string[]
  certifications: string[]
  specs: { label: string; value: string }[]
  icon: string
}

export const productLines: ProductLine[] = [
  {
    slug: 'pet-fiber',
    name: 'PET Fiber',
    short: 'PET',
    tagline: 'Virgin & regenerated polyester staple fiber and filament yarn.',
    color: 'var(--pet)',
    description:
      'Virgin and regenerated (recycled) polyester staple fiber and filament yarn. Solid and hollow profile, siliconized, high-tenacity and flame-retardant specialty grades available. GRS-certified regenerated grades are sourced from PET bottle and textile waste streams, with recycled-content claims verified before listing.',
    grades: [
      'Virgin solid', 'Virgin hollow', 'Regenerated (rPET)', 'Siliconized',
      'High tenacity', 'Flame retardant', 'Bi-component', 'Semi-virgin',
    ],
    colors: ['White', 'Raw White'],
    colorNote: 'White and Raw White are the standard base colors. Other colors are customizable and available on request; they are not standard SKUs.',
    matting: ['Dull', 'Semi-Dull', 'Bright'],
    certifications: ['GRS (Global Recycled Standard)', 'Recycled-content mass-balance verification', 'OEKO-TEX flagging where applicable'],
    specs: [
      { label: 'Linear density', value: '1.3–28 dtex' },
      { label: 'Cut length', value: '32–150 mm' },
      { label: 'Profile', value: 'Solid or hollow (1–7 hole)' },
      { label: 'Crimp', value: 'Low to high' },
      { label: 'Matting', value: 'Dull, semi-dull or bright' },
      { label: 'Color', value: 'White, Raw White (standard base colors); other colors customizable on request' },
      { label: 'Origin', value: 'Virgin, semi-virgin, regenerated' },
      { label: 'Applications', value: 'Spinning, nonwoven, filling/hometextile (pillows, duvets), technical/automotive' },
    ],
    icon: '⬡',
  },
  {
    slug: 'pp-fiber',
    name: 'PP Fiber',
    short: 'PP',
    tagline: 'Virgin & regenerated polypropylene staple fiber.',
    color: 'var(--pp)',
    description:
      'Virgin and regenerated polypropylene staple fiber for nonwoven, geotextile, technical and hygiene-grade applications. Mono and bi-component grades available, with crimp and matting specified per application.',
    grades: [
      'Virgin mono', 'Bi-component', 'Regenerated (rPP)', 'Hygiene grade',
      'Geotextile grade', 'Nonwoven grade',
    ],
    colors: ['White', 'Raw White'],
    colorNote: 'White and Raw White are the standard base colors. Other colors are customizable and available on request; they are not standard SKUs.',
    matting: ['Dull', 'Semi-Dull', 'Bright'],
    certifications: ['GRS (Global Recycled Standard)', 'Recycled-content mass-balance verification'],
    specs: [
      { label: 'Linear density', value: '1.7–17 dtex' },
      { label: 'Cut length', value: '38–100 mm' },
      { label: 'Profile', value: 'Solid, round; mono or bi-component' },
      { label: 'Crimp', value: 'Low to medium' },
      { label: 'Matting', value: 'Dull, semi-dull or bright' },
      { label: 'Color', value: 'White, Raw White (standard base colors); other colors customizable on request' },
      { label: 'Origin', value: 'Virgin, regenerated' },
      { label: 'Applications', value: 'Nonwoven, geotextile, technical, hygiene-grade' },
    ],
    icon: '⬡',
  },
  {
    slug: 'pa-fiber',
    name: 'PA Fiber',
    short: 'PA',
    tagline: 'Polyamide 6 / 6.6 staple fiber and technical filament yarn.',
    color: 'var(--pa)',
    description:
      'Polyamide 6 and 6.6 staple fiber and technical filament yarn for carpet, technical textile and industrial spinning grades. High-tenacity and specialty variants available on request.',
    grades: [
      'PA6 staple', 'PA66 staple', 'High tenacity', 'Carpet grade',
      'Technical filament yarn', 'Industrial spinning grade',
    ],
    colors: ['White', 'Raw White'],
    colorNote: 'White and Raw White are the standard base colors. Other colors are customizable and available on request; they are not standard SKUs.',
    matting: ['Dull', 'Semi-Dull', 'Bright'],
    certifications: ['GRS (Global Recycled Standard), for regenerated grades', 'Recycled-content mass-balance verification'],
    specs: [
      { label: 'Linear density', value: '2.2–22 dtex' },
      { label: 'Cut length', value: '51–120 mm' },
      { label: 'Profile', value: 'Solid, round or trilobal' },
      { label: 'Crimp', value: 'Medium to high' },
      { label: 'Matting', value: 'Dull, semi-dull or bright' },
      { label: 'Color', value: 'White, Raw White (standard base colors); other colors customizable on request' },
      { label: 'Origin', value: 'Virgin, regenerated' },
      { label: 'Applications', value: 'Carpet, technical textile, industrial spinning' },
    ],
    icon: '⬡',
  },
]

export function getProductLine(slug: string) {
  return productLines.find((p) => p.slug === slug)
}
