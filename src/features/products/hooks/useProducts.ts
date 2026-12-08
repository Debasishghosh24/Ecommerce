import { useQuery } from '@tanstack/react-query'
import {
  getProductById,
  getProducts,
  getProductsByCategory,
  getProductsByCategorySlugs,
  searchProducts,
} from '@/services/productService'
import { fetchProductDetail } from '../services/productDetail.service'

export function useProducts(limit = 60, skip = 0) {
  return useQuery({
    queryKey: ['api-products', limit, skip],
    queryFn: ({ signal }) => getProducts({ limit, skip, signal }),
    select: (res) => res.products,
  })
}

export function useDealOfTheDayProducts() {
  return useQuery({
    queryKey: ['api-products', 'deals'],
    queryFn: ({ signal }) =>
      getProducts({
        limit: 12,
        skip: 0,
        sortBy: 'discountPercentage',
        order: 'desc',
        signal,
      }),
    select: (res) => res.products,
  })
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['api-product', id],
    queryFn: ({ signal }) => getProductById(id, signal),
    enabled: Boolean(id),
  })
}

export function useProductDetail(slugOrId: string) {
  return useQuery({
    queryKey: ['product-detail', slugOrId],
    queryFn: ({ signal }) => fetchProductDetail(slugOrId, signal),
    enabled: Boolean(slugOrId),
  })
}

export function useRelatedProducts(category: string, excludeId: string) {
  return useQuery({
    queryKey: ['related-products', category, excludeId],
    queryFn: ({ signal }) =>
      getProductsByCategory(category, { limit: 10, signal }),
    select: (res) =>
      res.products.filter((p) => p.id !== excludeId).slice(0, 5),
    enabled: Boolean(category),
  })
}

export function useCategoryApiProducts(
  slugs: string[],
  sort: 'relevance' | 'price-asc' | 'price-desc' | 'rating',
  limit: number,
  skip: number
) {
  return useQuery({
    queryKey: ['category-api-products', slugs.join(','), sort, limit, skip],
    queryFn: ({ signal }) =>
      getProductsByCategorySlugs(slugs, { limit, skip, sort, signal }),
    enabled: slugs.length > 0,
  })
}

export function useSearchApiProducts(query: string, limit = 30) {
  return useQuery({
    queryKey: ['search-api-products', query, limit],
    queryFn: ({ signal }) => searchProducts(query, { limit, signal }),
    enabled: query.trim().length > 0,
  })
}
