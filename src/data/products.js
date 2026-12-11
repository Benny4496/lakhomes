import { PRODUCT_IMAGE_BASE } from '../utils/constants.js'

const sampleImageDescriptions = [
  'Dark wood entrance door with decorative glass panels',
  'Charcoal-gray entrance door with simple horizontal panels',
  'Warm wood entrance door with vertical grain',
  'Light gray entrance door with horizontal panel details',
  'Geometric diagonal-grain wood entrance door',
  'White modern entrance door with glass side panels',
  'Double wooden entrance doors with raised panels',
]

export const products = Array.from({ length: 7 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0')

  return {
    id: `sample-door-${number}`,
    name: `Sample Door ${number}`,
    category: 'Door image',
    image: `${PRODUCT_IMAGE_BASE}/product-${number}.jpg`,
    imageAlt: `${sampleImageDescriptions[index]} — illustrative sample`,
    description:
      'Illustrative sample visual only. Product specifications, availability and pricing are not confirmed.',
  }
})
