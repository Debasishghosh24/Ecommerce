export const USD_TO_INR = 85

export function usdToINR(usdAmount: number): number {
  if (!Number.isFinite(usdAmount) || usdAmount <= 0) return 0
  return Math.round(usdAmount * USD_TO_INR)
}

export function computeMrpINR(
  sellingPriceINR: number,
  discountPercentage?: number
): number {
  if (!discountPercentage || discountPercentage <= 0 || discountPercentage >= 95) {
    return sellingPriceINR
  }
  const rawMrp = sellingPriceINR / (1 - discountPercentage / 100)
  return Math.max(sellingPriceINR, Math.round(rawMrp))
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe)
}
