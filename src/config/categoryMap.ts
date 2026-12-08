export interface CategoryMapEntry {
  slug: string
  title: string
  subtitle: string
  apiSlugs: string[]
}

export const CATEGORY_MAP: Record<string, CategoryMapEntry> = {
  mobiles: {
    slug: 'mobiles',
    title: 'Mobiles',
    subtitle: 'Latest 5G smartphones & flagship devices',
    apiSlugs: ['smartphones'],
  },
  laptops: {
    slug: 'laptops',
    title: 'Laptops',
    subtitle: 'Ultrabooks, creator notebooks & workstations',
    apiSlugs: ['laptops'],
  },
  electronics: {
    slug: 'electronics',
    title: 'Electronics',
    subtitle: 'Tablets, chargers, audio & smart accessories',
    apiSlugs: ['mobile-accessories', 'tablets'],
  },
  fashion: {
    slug: 'fashion',
    title: 'Fashion',
    subtitle: 'Apparel, footwear, watches, bags & eyewear',
    apiSlugs: [
      'mens-shirts',
      'mens-shoes',
      'mens-watches',
      'womens-dresses',
      'womens-shoes',
      'womens-watches',
      'womens-bags',
      'womens-jewellery',
      'tops',
      'sunglasses',
    ],
  },
  'home-living': {
    slug: 'home-living',
    title: 'Home & Living',
    subtitle: 'Furniture, home decor & kitchen essentials',
    apiSlugs: ['furniture', 'home-decoration', 'kitchen-accessories'],
  },
  beauty: {
    slug: 'beauty',
    title: 'Beauty',
    subtitle: 'Skincare, fragrances & everyday beauty',
    apiSlugs: ['beauty', 'fragrances', 'skin-care'],
  },
  sports: {
    slug: 'sports',
    title: 'Sports',
    subtitle: 'Training gear, equipment & accessories',
    apiSlugs: ['sports-accessories'],
  },
  groceries: {
    slug: 'groceries',
    title: 'Groceries',
    subtitle: 'Fresh produce, pantry staples & everyday essentials',
    apiSlugs: ['groceries'],
  },
  toys: {
    slug: 'toys',
    title: 'Toys & Games',
    subtitle: 'Curated toys & games launching soon on MegaMart',
    apiSlugs: [],
  },
}

export function getCategoryMapEntry(slug: string): CategoryMapEntry | undefined {
  return CATEGORY_MAP[slug.toLowerCase()]
}
