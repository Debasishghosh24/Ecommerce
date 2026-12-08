import type { ProductColorOption } from '../types/product.types'
import { cn } from '@/utils/cn'

interface ColorSelectorProps {
  colors: ProductColorOption[]
  selectedColorId: string
  onSelectColor: (colorId: string) => void
}

export function ColorSelector({
  colors,
  selectedColorId,
  onSelectColor,
}: ColorSelectorProps) {
  if (colors.length === 0) return null

  const active = colors.find((c) => c.id === selectedColorId) ?? colors[0]

  return (
    <section aria-label="Color selection" className="space-y-3">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-medium uppercase tracking-wider text-text-muted">Color</span>
        <span className="text-text-muted">·</span>
        <span className="font-medium text-text">
          {active.name}
          {!active.inStock && ' (Out of stock)'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {colors.map((color) => {
          const isSelected = color.id === active.id
          const isDisabled = !color.inStock

          return (
            <button
              key={color.id}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectColor(color.id)}
              title={isDisabled ? `${color.name} — Out of stock` : color.name}
              aria-label={color.name}
              aria-pressed={isSelected}
              className={cn(
                'relative h-7 w-7 rounded-full border border-black/15 transition-all',
                isSelected && 'ring-2 ring-primary ring-offset-2 ring-offset-bg',
                isDisabled
                  ? 'cursor-not-allowed opacity-40'
                  : 'cursor-pointer hover:scale-105'
              )}
              style={{ backgroundColor: color.swatch }}
            >
              {isDisabled && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 m-auto h-[1.5px] w-7 -rotate-45 bg-text/70"
                />
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
