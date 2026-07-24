export const products = [
  {
    id: 'rose-bouquet',
    name: 'Crochet Rose Bouquet',
    category: 'bouquets',
    image: '/bouquet flower.jpeg',
    description: 'A handmade bouquet of crochet roses, wrapped and ribboned — a keepsake that never wilts.',
  },
  {
    id: 'red-rose-bunch',
    name: 'Red Rose Bunch',
    category: 'bouquets',
    image: '/rose bucket insta.png',
    description: 'A full bunch of deep red crochet roses on a matching doily base, handmade with love.',
  },
  {
    id: 'gajra',
    name: 'Crochet Gajra',
    category: 'gajra',
    image: '/Gajray.png',
    description: 'Soft crochet gajra strands in ivory and crimson, a wearable everlasting bloom.',
  },
  {
    id: 'brown-macrame-bag',
    name: 'Brown Macrame Bag',
    category: 'bags',
    image: '/Brown Mecrame bag.png',
    description: 'A woven crossbody bag with a tasseled drop and braided strap, finished in warm brown.',
  },
  {
    id: 'navy-macrame-bag',
    name: 'Navy Quilted Bag',
    category: 'bags',
    image: '/Mecrsme Bag.png',
    description: 'A structured quilted crossbody in deep navy with a gold chain strap.',
  },
  {
    id: 'red-rose-bag',
    name: 'Red Rose Bag',
    category: 'bags',
    image: '/RED ROSE BAG.png',
    description: 'A statement bag shaped like a blooming crochet rose, with a gold ring handle and chain strap.',
  },
  {
    id: 'khizra-quran-cover',
    name: 'Khizra Floral Quran Cover',
    category: 'quran-covers',
    image: '/Khizra Quran Cover.png',
    description: 'A soft crochet Quran cover with delicate floral detailing, handmade for everyday use.',
  },
  {
    id: 'kaba-quran-cover',
    name: 'Divine Protection Quran Cover',
    category: 'quran-covers',
    image: '/Quran Cover Kaba.png',
    description: 'A black and gold crochet Quran cover inspired by the Kaaba, with a crescent moon detail.',
  },
]

export function filterProductsByCategory(list, category) {
  if (category === 'all') return list
  return list.filter((p) => p.category === category)
}

export const categoryLabels = {
  bouquets: 'Bouquet',
  bags: 'Bag',
  'quran-covers': 'Quran Cover',
  gajra: 'Gajra',
}

export function formatCategoryLabel(key) {
  return key
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
