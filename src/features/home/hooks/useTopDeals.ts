import { useCallback, useMemo } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router'
import { TOP_DEALS_CATALOG } from '@/features/home/api/topDeals.mock'
import { getDiscountPercent } from '@/features/home/types/topDeals.types'
import type {
  DealDepartment,
  DealSortOption,
  TopDealProduct,
  TopDealsFilterState,
} from '@/features/home/types/topDeals.types'

export const ALL_DEPARTMENTS: DealDepartment[] = [
  'Mobiles',
  'Laptops',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Groceries',
  'Beauty',
  'Sports',
]

export const PRICE_MIN_LIMIT = 0
export const PRICE_MAX_LIMIT = 120000
export const DEFAULT_MIN_DISCOUNT = 25

function parseFiltersFromParams(params: URLSearchParams): TopDealsFilterState {
  const deptParam = params.get('dept')
  const brandParam = params.get('brand')
  const minPriceParam = Number(params.get('minPrice'))
  const maxPriceParam = Number(params.get('maxPrice'))
  const discountParam = Number(params.get('discount'))
  const sortParam = params.get('sort') as DealSortOption | null

  const departments = deptParam
    ? (deptParam
        .split(',')
        .filter((d): d is DealDepartment =>
          ALL_DEPARTMENTS.includes(d as DealDepartment)
        ))
    : []

  const brands = brandParam ? brandParam.split(',').filter(Boolean) : []

  const minPrice =
    Number.isFinite(minPriceParam) && minPriceParam >= PRICE_MIN_LIMIT
      ? minPriceParam
      : PRICE_MIN_LIMIT

  const maxPrice =
    Number.isFinite(maxPriceParam) && maxPriceParam > 0 && maxPriceParam <= PRICE_MAX_LIMIT
      ? maxPriceParam
      : PRICE_MAX_LIMIT

  const minDiscount =
    Number.isFinite(discountParam) && discountParam >= 10
      ? discountParam
      : DEFAULT_MIN_DISCOUNT

  const validSorts: DealSortOption[] = ['discount', 'price-asc', 'price-desc', 'rating']
  const sort = sortParam && validSorts.includes(sortParam) ? sortParam : 'discount'

  return {
    departments,
    brands,
    minPrice,
    maxPrice,
    minDiscount,
    sort,
  }
}

async function fetchFilteredTopDeals(
  filters: TopDealsFilterState
): Promise<TopDealProduct[]> {
  const filtered = TOP_DEALS_CATALOG.filter((item) => {
    const discount = getDiscountPercent(item.mrp, item.price)
    if (discount < filters.minDiscount) return false
    if (
      filters.departments.length > 0 &&
      !filters.departments.includes(item.department)
    ) {
      return false
    }
    if (filters.brands.length > 0 && !filters.brands.includes(item.brand)) {
      return false
    }
    if (item.price < filters.minPrice || item.price > filters.maxPrice) {
      return false
    }
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating || b.reviewCount - a.reviewCount
      case 'discount':
      default:
        return getDiscountPercent(b.mrp, b.price) - getDiscountPercent(a.mrp, a.price)
    }
  })

  return Promise.resolve(sorted)
}

export function useTopDeals() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams]
  )

  const updateParams = useCallback(
    (updater: (next: URLSearchParams) => void) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          updater(next)
          return next
        },
        { preventScrollReset: true }
      )
    },
    [setSearchParams]
  )

  const toggleDepartment = useCallback(
    (dept: DealDepartment) => {
      updateParams((next) => {
        const current = parseFiltersFromParams(next).departments
        const updated = current.includes(dept)
          ? current.filter((d) => d !== dept)
          : [...current, dept]

        if (updated.length > 0) {
          next.set('dept', updated.join(','))
        } else {
          next.delete('dept')
        }

        // Drop brands that no longer belong to the selected departments
        const allowedBrands = new Set(
          TOP_DEALS_CATALOG.filter(
            (item) => updated.length === 0 || updated.includes(item.department)
          ).map((item) => item.brand)
        )
        const currentBrands = parseFiltersFromParams(next).brands.filter((b) =>
          allowedBrands.has(b)
        )
        if (currentBrands.length > 0) {
          next.set('brand', currentBrands.join(','))
        } else {
          next.delete('brand')
        }
      })
    },
    [updateParams]
  )

  const toggleBrand = useCallback(
    (brand: string) => {
      updateParams((next) => {
        const current = parseFiltersFromParams(next).brands
        const updated = current.includes(brand)
          ? current.filter((b) => b !== brand)
          : [...current, brand]

        if (updated.length > 0) {
          next.set('brand', updated.join(','))
        } else {
          next.delete('brand')
        }
      })
    },
    [updateParams]
  )

  const setPriceRange = useCallback(
    (minPrice: number, maxPrice: number) => {
      updateParams((next) => {
        if (minPrice > PRICE_MIN_LIMIT) {
          next.set('minPrice', String(minPrice))
        } else {
          next.delete('minPrice')
        }
        if (maxPrice < PRICE_MAX_LIMIT) {
          next.set('maxPrice', String(maxPrice))
        } else {
          next.delete('maxPrice')
        }
      })
    },
    [updateParams]
  )

  const setMinDiscount = useCallback(
    (discount: number) => {
      updateParams((next) => {
        if (discount === DEFAULT_MIN_DISCOUNT) {
          next.delete('discount')
        } else {
          next.set('discount', String(discount))
        }
      })
    },
    [updateParams]
  )

  const setSort = useCallback(
    (sort: DealSortOption) => {
      updateParams((next) => {
        if (sort === 'discount') {
          next.delete('sort')
        } else {
          next.set('sort', sort)
        }
      })
    },
    [updateParams]
  )

  const resetFilters = useCallback(() => {
    updateParams((next) => {
      next.delete('dept')
      next.delete('brand')
      next.delete('minPrice')
      next.delete('maxPrice')
      next.delete('discount')
      next.delete('sort')
    })
  }, [updateParams])

  const query = useQuery({
    queryKey: ['top-deals', filters],
    queryFn: () => fetchFilteredTopDeals(filters),
    placeholderData: keepPreviousData,
  })

  const departmentCounts = useMemo(() => {
    const counts = new Map<DealDepartment, number>()
    for (const dept of ALL_DEPARTMENTS) counts.set(dept, 0)

    for (const item of TOP_DEALS_CATALOG) {
      if (getDiscountPercent(item.mrp, item.price) >= filters.minDiscount) {
        counts.set(item.department, (counts.get(item.department) ?? 0) + 1)
      }
    }
    return counts
  }, [filters.minDiscount])

  const availableBrands = useMemo(() => {
    const brandCounts = new Map<string, number>()
    for (const item of TOP_DEALS_CATALOG) {
      if (getDiscountPercent(item.mrp, item.price) < filters.minDiscount) continue
      if (
        filters.departments.length > 0 &&
        !filters.departments.includes(item.department)
      ) {
        continue
      }
      brandCounts.set(item.brand, (brandCounts.get(item.brand) ?? 0) + 1)
    }
    return Array.from(brandCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [filters.departments, filters.minDiscount])

  return {
    filters,
    deals: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    departmentCounts,
    availableBrands,
    toggleDepartment,
    toggleBrand,
    setPriceRange,
    setMinDiscount,
    setSort,
    resetFilters,
  }
}
