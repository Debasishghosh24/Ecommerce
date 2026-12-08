import { CATEGORY_CONFIGS } from '@/features/categories/config/registry'
import { ESSENTIALS_CATALOG } from '@/features/home/api/essentials.mock'
import { DEAL_OF_THE_DAY_ITEMS } from '@/features/home/api/home.mock'
import { TOP_DEALS_CATALOG } from '@/features/home/api/topDeals.mock'
import { SAMPLE_MOBILES } from '@/features/mobiles/api/mobiles.mock'
import type { MobilePhone } from '@/features/mobiles/types/mobiles.types'
import { getProductById } from '@/services/productService'
import { MOCK_PRODUCTS } from '../api/products.mock'
import type {
  Product,
  ProductColorOption,
  ProductDetail,
  ProductOptionKind,
  ProductReview,
  ProductSpecGroup,
  ProductVariantOption,
} from '../types/product.types'

function cleanDisplayTitle(rawName: string): string {
  return rawName
    .replace(/\s*\([^)]*(?:GB|TB|RAM|SSD|Grey|Black|White|Orange|Blue|Green|Titanium)[^)]*\)/gi, '')
    .replace(/\bRam\s+\d+\s*G\b/gi, '')
    .replace(/\b(?:Orange|Black|Silver|White|Blue)\s+\d+\s*(?:GB|TB)\b/gi, '')
    .replace(/\s+\d+\s*(?:GB|TB)\b$/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

export function calculateEmi(price: number): { monthlyAmount: number; months: number } | undefined {
  if (price < 5000) return undefined
  const months = price >= 40000 ? 12 : 6
  return {
    monthlyAmount: Math.round(price / months),
    months,
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function uniqueImages(list: Array<string | undefined>): string[] {
  return Array.from(new Set(list.filter((src): src is string => Boolean(src))))
}

function detectOptionKind(category: string, name: string, slug: string): ProductOptionKind {
  const haystack = `${category} ${name} ${slug}`.toLowerCase()
  if (
    haystack.includes('laptop') ||
    haystack.includes('ultrabook') ||
    haystack.includes('macbook')
  ) {
    return 'laptop'
  }
  if (
    category.toLowerCase() === 'mobiles' ||
    haystack.includes('mobile') ||
    haystack.includes('phone') ||
    haystack.includes('iphone') ||
    haystack.includes('galaxy') ||
    haystack.includes('pixel') ||
    haystack.includes('redmi') ||
    haystack.includes('oneplus')
  ) {
    return 'phone'
  }
  if (
    category.toLowerCase() === 'fashion' ||
    category.toLowerCase() === 'clothing' ||
    haystack.includes('t-shirt') ||
    haystack.includes('shirt') ||
    haystack.includes('shoes') ||
    haystack.includes('sneaker') ||
    haystack.includes('jacket')
  ) {
    return 'clothing'
  }
  return 'default'
}

const EXTRA_GALLERY_BY_SLUG: Record<string, string[]> = {}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function createGalleryHighlightCard(
  badge: string,
  title: string,
  subtitle: string,
  bgHex: string,
  accentHex: string
): string {
  const safeBadge = escapeXml(badge.slice(0, 26))
  const safeTitle = escapeXml(title.slice(0, 32))
  const safeSub = escapeXml(subtitle.slice(0, 44))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640">
  <rect width="600" height="640" rx="32" fill="${bgHex}"/>
  <circle cx="490" cy="110" r="140" fill="${accentHex}" opacity="0.12"/>
  <circle cx="110" cy="540" r="120" fill="${accentHex}" opacity="0.09"/>
  <rect x="48" y="56" width="210" height="36" rx="18" fill="${accentHex}"/>
  <text x="153" y="79" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">${safeBadge}</text>
  <rect x="48" y="138" width="504" height="360" rx="28" fill="#FFFFFF" opacity="0.92"/>
  <text x="300" y="295" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="26" font-weight="800" fill="#14181A">${safeTitle}</text>
  <text x="300" y="340" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="16" font-weight="500" fill="#475569">${safeSub}</text>
  <rect x="210" y="405" width="180" height="8" rx="4" fill="${accentHex}" opacity="0.35"/>
  <text x="300" y="565" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="600" fill="${accentHex}">MEGAMART VERIFIED</text>
</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function ensureMinimumFourImages(
  images: string[],
  params: {
    name: string
    brand?: string
    category: string
    highlights: string[]
    mobileSource?: MobilePhone
  }
): string[] {
  const unique = uniqueImages(images)
  if (unique.length >= 4) return unique

  const fallbackCards: string[] = params.mobileSource
    ? [
      createGalleryHighlightCard(
        'DISPLAY & DESIGN',
        params.mobileSource.display.slice(0, 30),
        `${params.mobileSource.ram} RAM • ${params.mobileSource.storage} Storage`,
        '#E7F3F1',
        '#0B4F4A'
      ),
      createGalleryHighlightCard(
        'CAMERA SYSTEM',
        params.mobileSource.camera.slice(0, 30),
        `${params.mobileSource.brand} ${params.mobileSource.model}`,
        '#EEF2F6',
        '#14746D'
      ),
      createGalleryHighlightCard(
        'ALL-DAY POWER',
        params.mobileSource.battery,
        'Fast Charging • 5G Ready',
        '#F3F1EA',
        '#0B4F4A'
      ),
      createGalleryHighlightCard(
        'IN THE BOX',
        '1 Year Brand Warranty',
        '7-Day MegaMart Easy Replacement',
        '#EDF5E8',
        '#15803D'
      ),
    ]
    : [
      createGalleryHighlightCard(
        params.category.toUpperCase(),
        params.brand ?? 'MegaMart Select',
        params.highlights[0] ?? params.name,
        '#E7F3F1',
        '#0B4F4A'
      ),
      createGalleryHighlightCard(
        'KEY HIGHLIGHT',
        params.name.slice(0, 30),
        params.highlights[1] ?? 'Verified Quality & Fast Dispatch',
        '#EEF2F6',
        '#14746D'
      ),
      createGalleryHighlightCard(
        'QUALITY ASSURED',
        '100% Authentic Product',
        params.highlights[2] ?? 'Sealed Pack & Quality Checked',
        '#F3F1EA',
        '#0B4F4A'
      ),
      createGalleryHighlightCard(
        'MEGAMART CARE',
        'Express Delivery',
        'Easy 7-Day Returns & Support',
        '#EDF5E8',
        '#15803D'
      ),
    ]

  const combined = [...unique]
  for (const card of fallbackCards) {
    if (combined.length >= 4) break
    if (!combined.includes(card)) {
      combined.push(card)
    }
  }
  return combined
}

function buildReviews(productName: string, rating: number): ProductReview[] {
  return [
    {
      id: 'rev-1',
      author: 'Arjun Mehta',
      rating: Math.min(5, Math.max(4, Math.round(rating))),
      date: '14 Nov 2026',
      title: 'Worth every rupee — clean build & fast delivery',
      comment: `Ordered ${productName} from MegaMart and received it the next morning. Packaging was sealed and performance has been rock solid so far.`,
      verified: true,
      helpfulCount: 28,
    },
    {
      id: 'rev-2',
      author: 'Priya Nair',
      rating: 5,
      date: '02 Nov 2026',
      title: 'Great value at this price',
      comment:
        'Exactly as described in the specifications. The finish feels premium and battery / everyday reliability easily meets expectations.',
      verified: true,
      helpfulCount: 14,
    },
    {
      id: 'rev-3',
      author: 'Rohan Kulkarni',
      rating: 4,
      date: '21 Oct 2026',
      title: 'Solid quality, minor learning curve',
      comment:
        'Very happy with the purchase overall. Checkout and instant discount worked smoothly without any hassle.',
      verified: true,
      helpfulCount: 9,
    },
  ]
}

function buildColorsAndVariants(
  kind: ProductOptionKind,
  basePrice: number,
  baseMrp: number | undefined,
  baseStock: number,
  primaryImages: string[],
  name: string,
  mobileSource?: MobilePhone
): {
  colors: ProductColorOption[]
  variants: ProductVariantOption[]
  variantHeading: string
} {
  const deduped = uniqueImages(primaryImages)

  if (kind === 'laptop') {
    const first = deduped[0]
    const second = deduped[1] ?? first
    const colors: ProductColorOption[] = [
      {
        id: 'space-silver',
        name: 'Space Silver',
        swatch: '#94A3B8',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'deep-teal',
        name: 'Deep Teal',
        swatch: '#0B4F4A',
        thumbnail: second,
        images: uniqueImages([second, ...deduped]),
        inStock: true,
      },
      {
        id: 'midnight-graphite',
        name: 'Midnight Graphite',
        swatch: '#1E293B',
        thumbnail: first,
        images: deduped,
        inStock: false,
      },
    ]

    const variants: ProductVariantOption[] = [
      {
        id: '16gb-512gb-ssd',
        label: '16 GB / 512 GB SSD',
        price: basePrice,
        mrp: baseMrp,
        stock: Math.min(baseStock, 4) || 1,
        emiMonthly: calculateEmi(basePrice)?.monthlyAmount,
      },
      {
        id: '24gb-1tb-ssd',
        label: '24 GB / 1 TB SSD',
        price: basePrice + 22000,
        mrp: baseMrp ? baseMrp + 25000 : undefined,
        stock: 1,
        emiMonthly: calculateEmi(basePrice + 22000)?.monthlyAmount,
      },
      {
        id: '32gb-1tb-ssd',
        label: '32 GB / 1 TB SSD',
        price: basePrice + 38000,
        mrp: baseMrp ? baseMrp + 42000 : undefined,
        stock: 0,
      },
    ]

    return { colors, variants, variantHeading: 'Configuration' }
  }

  if (kind === 'phone') {
    const first = deduped[0]
    const second = deduped[1] ?? first
    const isAppleFlagship = name.toLowerCase().includes('iphone')

    if (isAppleFlagship) {
      const colors: ProductColorOption[] = [
        {
          id: 'cosmic-orange',
          name: 'Cosmic Orange',
          swatch: '#D96B27',
          thumbnail: first,
          images: deduped,
          inStock: true,
        },
        {
          id: 'black-titanium',
          name: 'Black Titanium',
          swatch: '#1C1D1F',
          thumbnail: second,
          images: deduped,
          inStock: true,
        },
        {
          id: 'natural-titanium',
          name: 'Natural Titanium',
          swatch: '#A39E93',
          thumbnail: first,
          images: deduped,
          inStock: true,
        },
        {
          id: 'desert-titanium',
          name: 'Desert Titanium',
          swatch: '#C5AA8C',
          thumbnail: first,
          images: deduped,
          inStock: false,
        },
      ]

      const variants: ProductVariantOption[] = [
        {
          id: '256gb',
          label: '256 GB',
          price: basePrice,
          mrp: baseMrp,
          stock: 4,
          emiMonthly: calculateEmi(basePrice)?.monthlyAmount,
        },
        {
          id: '512gb',
          label: '512 GB',
          price: basePrice + 20000,
          mrp: baseMrp ? baseMrp + 20000 : undefined,
          stock: 2,
          emiMonthly: calculateEmi(basePrice + 20000)?.monthlyAmount,
        },
        {
          id: '1tb',
          label: '1 TB',
          price: basePrice + 40000,
          mrp: baseMrp ? baseMrp + 40000 : undefined,
          stock: 0,
        },
      ]

      return { colors, variants, variantHeading: 'Storage' }
    }

    const colors: ProductColorOption[] = [
      {
        id: 'titanium-black',
        name: 'Titanium Black',
        swatch: '#1F2937',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'glacier-teal',
        name: 'Glacier Teal',
        swatch: '#0B4F4A',
        thumbnail: second,
        images: deduped,
        inStock: true,
      },
      {
        id: 'mist-silver',
        name: 'Mist Silver',
        swatch: '#CBD5E1',
        thumbnail: first,
        images: deduped,
        inStock: false,
      },
    ]

    const baseRam = mobileSource?.ram ?? '8 GB'
    const baseStorage = mobileSource?.storage ?? '128 GB'
    const baseLabel = `${baseStorage} + ${baseRam}`
    const higherStorage = baseStorage.includes('512')
      ? '1 TB'
      : baseStorage.includes('256')
        ? '512 GB'
        : '256 GB'
    const higherRam = baseRam.includes('12') ? '16 GB' : '12 GB'

    const variants: ProductVariantOption[] = [
      {
        id: slugify(baseLabel),
        label: baseLabel,
        price: basePrice,
        mrp: baseMrp,
        stock: mobileSource?.stock ?? 1,
        emiMonthly: calculateEmi(basePrice)?.monthlyAmount,
      },
      {
        id: slugify(`${higherStorage}-${higherRam}`),
        label: `${higherStorage} + ${higherRam}`,
        price: basePrice + 6000,
        mrp: baseMrp ? baseMrp + 7000 : undefined,
        stock: 5,
        emiMonthly: calculateEmi(basePrice + 6000)?.monthlyAmount,
      },
    ]

    return { colors, variants, variantHeading: 'Storage' }
  }

  if (kind === 'clothing') {
    const isFootwear = name.toLowerCase().includes('shoe') || name.toLowerCase().includes('sneaker')
    const first = deduped[0]
    const second = deduped[1] ?? first
    const colors: ProductColorOption[] = [
      {
        id: 'forest-teal',
        name: 'Forest Teal',
        swatch: '#0B4F4A',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'charcoal',
        name: 'Charcoal',
        swatch: '#334155',
        thumbnail: second,
        images: uniqueImages([second, ...deduped]),
        inStock: true,
      },
      {
        id: 'sand-beige',
        name: 'Sand Beige',
        swatch: '#D6D3C9',
        thumbnail: first,
        images: deduped,
        inStock: false,
      },
    ]

    const sizeLabels = isFootwear ? ['UK 7', 'UK 8', 'UK 9', 'UK 10'] : ['S', 'M', 'L', 'XL']
    const variants: ProductVariantOption[] = sizeLabels.map((label, idx) => ({
      id: slugify(label),
      label,
      price: basePrice,
      mrp: baseMrp,
      stock: idx === 3 ? 0 : idx === 2 ? 1 : baseStock,
      emiMonthly: basePrice >= 5000 ? Math.round(basePrice / 6) : undefined,
    }))

    return { colors, variants, variantHeading: 'Size' }
  }

  if (kind === 'beauty') {
    const first = deduped[0]
    const colors: ProductColorOption[] = [
      {
        id: 'rosewood-nude',
        name: 'Rosewood Nude',
        swatch: '#A85C60',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'berry-velvet',
        name: 'Berry Velvet',
        swatch: '#7F2B47',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'warm-caramel',
        name: 'Warm Caramel',
        swatch: '#B97855',
        thumbnail: first,
        images: deduped,
        inStock: true,
      },
      {
        id: 'coral-mist',
        name: 'Coral Mist',
        swatch: '#D86C5F',
        thumbnail: first,
        images: deduped,
        inStock: false,
      },
    ]

    return { colors, variants: [], variantHeading: '' }
  }

  const first = deduped[0]
  const realSecond = deduped.find(
    (src, idx) => idx > 0 && !src.startsWith('data:image/svg+xml')
  )
  const colors: ProductColorOption[] = [
    {
      id: 'classic',
      name: 'Classic Finish',
      swatch: '#0B4F4A',
      thumbnail: first,
      images: deduped,
      inStock: true,
    },
    ...(realSecond
      ? [
        {
          id: 'matte-slate',
          name: 'Matte Slate',
          swatch: '#475569',
          thumbnail: realSecond,
          images: uniqueImages([realSecond, ...deduped]),
          inStock: true,
        },
      ]
      : []),
  ]

  return { colors, variants: [], variantHeading: '' }
}

function buildSpecsAndHighlights(
  kind: ProductOptionKind,
  name: string,
  brand: string | undefined,
  category: string,
  description: string,
  mobileSource?: MobilePhone
): { highlights: string[]; specifications: ProductSpecGroup[] } {
  if (kind === 'phone' && mobileSource) {
    return {
      highlights: [
        `${mobileSource.ram} RAM | ${mobileSource.storage} Internal Storage`,
        mobileSource.display,
        mobileSource.camera,
        `${mobileSource.battery} Battery with Fast Charging`,
        '1 Year Manufacturer Warranty + 7 Days MegaMart Replacement',
      ],
      specifications: [
        {
          group: 'General',
          items: [
            { label: 'Brand', value: mobileSource.brand },
            { label: 'Model', value: mobileSource.model },
            { label: 'SIM Type', value: 'Dual SIM (5G + 5G)' },
            { label: 'In The Box', value: 'Handset, USB-C Cable, SIM Ejector, Quick Guide' },
          ],
        },
        {
          group: 'Performance & Display',
          items: [
            { label: 'RAM & Storage', value: `${mobileSource.ram} / ${mobileSource.storage}` },
            { label: 'Display', value: mobileSource.display },
            { label: 'Camera', value: mobileSource.camera },
            { label: 'Battery', value: mobileSource.battery },
          ],
        },
      ],
    }
  }

  if (kind === 'laptop') {
    return {
      highlights: [
        '16 GB Unified Memory | 512 GB NVMe PCIe Gen 4 SSD',
        '14-inch Liquid Retina XDR Anti-Glare Display (120Hz)',
        'Precision Backlit Keyboard with Multi-Touch Force Trackpad',
        'Up to 18 Hours Battery Life with 67W USB-C Fast Charge',
      ],
      specifications: [
        {
          group: 'Hardware',
          items: [
            { label: 'Brand', value: brand ?? 'UltraBook' },
            { label: 'Display', value: '14.2" 3024 × 1964 Liquid Retina' },
            { label: 'Memory & Storage', value: 'Up to 32 GB RAM / 1 TB NVMe SSD' },
            { label: 'Chassis', value: 'Anodized CNC Aluminum' },
          ],
        },
        {
          group: 'Connectivity & Warranty',
          items: [
            { label: 'Ports', value: '3× Thunderbolt 4, HDMI 2.1, SDXC, MagCharge' },
            { label: 'Wireless', value: 'Wi-Fi 6E & Bluetooth 5.3' },
            { label: 'Warranty', value: '1 Year Onsite MegaMart Care' },
          ],
        },
      ],
    }
  }

  return {
    highlights: [
      description,
      `Authentic ${brand ?? 'MegaMart'} quality check verified`,
      'Same-day dispatch on orders placed before 4 PM',
      'Easy 7-day return & replacement guarantee',
    ],
    specifications: [
      {
        group: 'Product Details',
        items: [
          { label: 'Product', value: name },
          { label: 'Brand', value: brand ?? 'MegaMart Select' },
          { label: 'Category', value: category },
          { label: 'Warranty / Assurance', value: 'MegaMart Verified Quality' },
        ],
      },
    ],
  }
}

function createDetailFromBase(params: {
  id: string
  slug: string
  name: string
  brand?: string
  category: string
  description: string
  price: number
  mrp?: number
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  mobileSource?: MobilePhone
  optionKindOverride?: ProductOptionKind
}): ProductDetail {
  const kind =
    params.optionKindOverride ??
    detectOptionKind(params.category, params.name, params.slug)
  const { highlights, specifications } = buildSpecsAndHighlights(
    kind,
    params.name,
    params.brand,
    params.category,
    params.description,
    params.mobileSource
  )

  const extraImages = EXTRA_GALLERY_BY_SLUG[params.slug] ?? []
  const allImages = ensureMinimumFourImages([...params.images, ...extraImages], {
    name: params.name,
    brand: params.brand,
    category: params.category,
    highlights,
    mobileSource: params.mobileSource,
  })
  const { colors, variants, variantHeading } = buildColorsAndVariants(
    kind,
    params.price,
    params.mrp,
    params.stock,
    allImages,
    params.name,
    params.mobileSource
  )

  const emiInfo = calculateEmi(params.price)
  const hasOffer = params.price >= 2000
  const offerDiscount = Math.min(3500, Math.round(params.price * 0.05))
  const dealPrice = Math.max(1, params.price - offerDiscount)
  const displayTitle = cleanDisplayTitle(params.name)

  const isMobileCategory = params.category.toLowerCase() === 'mobiles'
  const categoryHref = isMobileCategory
    ? '/category/mobiles'
    : `/shop?category=${encodeURIComponent(slugify(params.category))}`
  const brandHref = params.brand
    ? isMobileCategory
      ? `/category/mobiles?brand=${encodeURIComponent(params.brand)}`
      : `/shop?search=${encodeURIComponent(params.brand)}`
    : undefined

  return {
    id: params.id,
    slug: params.slug,
    name: displayTitle,
    brand: params.brand,
    brandHref,
    category: params.category,
    categoryHref,
    description: params.description,
    rating: params.rating,
    reviewCount: params.reviewCount,
    optionKind: kind,
    variantHeading,
    price: params.price,
    mrp: params.mrp,
    stock: params.stock,
    colors,
    variants,
    offer: hasOffer
      ? {
        badgeText: 'MegaMart Deal',
        title: `Buy at ₹${dealPrice.toLocaleString('en-IN')}`,
        subtitle: emiInfo
          ? `No-Cost EMI @ ₹${emiInfo.monthlyAmount.toLocaleString('en-IN')}/mo for ${emiInfo.months} months`
          : 'Extra instant savings on MegaMart Pay',
        details: [
          `Instant ₹${offerDiscount.toLocaleString('en-IN')} off on MegaMart Pay & leading cards`,
          '5% unlimited cashback with MegaMart Prime Rewards',
          emiInfo
            ? `No-Cost EMI: ₹${emiInfo.monthlyAmount.toLocaleString('en-IN')}/month × ${emiInfo.months} months`
            : 'Free express doorstep delivery on this order',
        ],
      }
      : undefined,
    emi: emiInfo,
    highlights,
    specifications,
    reviews: buildReviews(params.name, params.rating),
  }
}

export async function fetchProductDetail(
  slugOrId: string,
  signal?: AbortSignal
): Promise<ProductDetail | undefined> {
  if (/^\d+$/.test(slugOrId)) {
    const apiProduct = await getProductById(slugOrId, signal)
    const detail = createDetailFromBase({
      id: apiProduct.id,
      slug: apiProduct.slug,
      name: apiProduct.title,
      brand: apiProduct.brand,
      category: apiProduct.category,
      description: apiProduct.description,
      price: apiProduct.price,
      mrp: apiProduct.mrp,
      rating: apiProduct.rating,
      reviewCount: apiProduct.reviewCount,
      stock: apiProduct.stock,
      images: apiProduct.images,
    })

    return {
      ...detail,
      rawCategory: apiProduct.category,
      shipping: apiProduct.shipping,
      warranty: apiProduct.warranty,
      returnPolicy: apiProduct.returnPolicy,
      reviews:
        apiProduct.reviews.length > 0 ? apiProduct.reviews : detail.reviews,
    }
  }
  const fromCatalog: Product | undefined = MOCK_PRODUCTS.find(
    (p) => p.slug === slugOrId || p.id === slugOrId
  )
  if (fromCatalog) {
    return createDetailFromBase({
      id: fromCatalog.id,
      slug: fromCatalog.slug,
      name: fromCatalog.name,
      brand: fromCatalog.brand,
      category: fromCatalog.category,
      description: fromCatalog.description,
      price: fromCatalog.price,
      mrp: fromCatalog.originalPrice,
      rating: fromCatalog.rating,
      reviewCount: fromCatalog.reviewCount,
      stock: fromCatalog.stock,
      images: uniqueImages([fromCatalog.image, fromCatalog.secondImage]),
    })
  }

  const fromTopDeals = TOP_DEALS_CATALOG.find(
    (p) => p.slug === slugOrId || p.id === slugOrId
  )
  if (fromTopDeals) {
    return createDetailFromBase({
      id: fromTopDeals.id,
      slug: fromTopDeals.slug,
      name: fromTopDeals.name,
      brand: fromTopDeals.brand,
      category: fromTopDeals.department,
      description: `${fromTopDeals.brand} ${fromTopDeals.name} — ${fromTopDeals.deliveryText}.`,
      price: fromTopDeals.price,
      mrp: fromTopDeals.mrp,
      rating: fromTopDeals.rating,
      reviewCount: fromTopDeals.reviewCount,
      stock: 6,
      images: uniqueImages([fromTopDeals.image, fromTopDeals.secondImage]),
    })
  }

  const fromDealOfDay = DEAL_OF_THE_DAY_ITEMS.find(
    (p) => p.slug === slugOrId || p.id === slugOrId
  )
  if (fromDealOfDay) {
    const brandMap: Record<string, string> = {
      'dotd-1': 'Apple',
      'dotd-2': 'Samsung',
      'dotd-3': 'UltraBook',
      'dotd-4': 'SoundCore',
      'dotd-5': 'ViewPro',
      'dotd-6': 'AeroFlex',
    }
    const categoryMap: Record<string, string> = {
      'dotd-1': 'Mobiles',
      'dotd-2': 'Mobiles',
      'dotd-3': 'Electronics',
      'dotd-4': 'Electronics',
      'dotd-5': 'Electronics',
      'dotd-6': 'Fashion',
    }
    return createDetailFromBase({
      id: fromDealOfDay.id,
      slug: fromDealOfDay.slug,
      name: fromDealOfDay.name,
      brand: brandMap[fromDealOfDay.id],
      category: categoryMap[fromDealOfDay.id] ?? 'Electronics',
      description: fromDealOfDay.description,
      price: fromDealOfDay.price,
      mrp: fromDealOfDay.originalPrice,
      rating: 4.8,
      reviewCount: 320,
      stock: 5,
      images: [fromDealOfDay.image],
    })
  }

  const fromMobiles = SAMPLE_MOBILES.find(
    (m) => m.slug === slugOrId || m.id === slugOrId
  )
  if (fromMobiles) {
    return createDetailFromBase({
      id: fromMobiles.id,
      slug: fromMobiles.slug,
      name: `${fromMobiles.brand} ${fromMobiles.model}`,
      brand: fromMobiles.brand,
      category: 'Mobiles',
      description: `${fromMobiles.ram} RAM • ${fromMobiles.storage} Storage • ${fromMobiles.display} • ${fromMobiles.camera} • ${fromMobiles.battery}`,
      price: fromMobiles.price,
      mrp: fromMobiles.mrp,
      rating: fromMobiles.rating || 4.5,
      reviewCount: fromMobiles.reviewCount || 120,
      stock: fromMobiles.stock || 5,
      images: uniqueImages(fromMobiles.images),
      mobileSource: fromMobiles,
    })
  }

  const fromEssentials = ESSENTIALS_CATALOG.find(
    (e) => e.slug === slugOrId || e.id === slugOrId
  )
  if (fromEssentials) {
    return createDetailFromBase({
      id: fromEssentials.id,
      slug: fromEssentials.slug,
      name: fromEssentials.name,
      brand: fromEssentials.brand,
      category: fromEssentials.category,
      description: `${fromEssentials.brand} ${fromEssentials.name} (${fromEssentials.packSize}) — fresh stock dispatched from MegaMart.`,
      price: fromEssentials.price,
      mrp: fromEssentials.mrp,
      rating: fromEssentials.rating,
      reviewCount: fromEssentials.reviewCount,
      stock: fromEssentials.stock,
      images: [fromEssentials.image],
    })
  }

  const fromCategoryConfigs = Object.values(CATEGORY_CONFIGS)
    .flatMap((cfg) => cfg.products)
    .find((p) => p.slug === slugOrId || p.id === slugOrId)

  if (fromCategoryConfigs) {
    return createDetailFromBase({
      id: fromCategoryConfigs.id,
      slug: fromCategoryConfigs.slug,
      name: fromCategoryConfigs.name,
      brand: fromCategoryConfigs.brand,
      category: fromCategoryConfigs.category,
      description:
        fromCategoryConfigs.subtitle ??
        `${fromCategoryConfigs.brand} ${fromCategoryConfigs.name} — ${fromCategoryConfigs.subType}.`,
      price: fromCategoryConfigs.price,
      mrp: fromCategoryConfigs.mrp,
      rating: fromCategoryConfigs.rating,
      reviewCount: fromCategoryConfigs.reviewCount,
      stock: fromCategoryConfigs.stock || 5,
      images: uniqueImages(fromCategoryConfigs.images),
      optionKindOverride: fromCategoryConfigs.optionKind,
    })
  }

  return undefined
}
