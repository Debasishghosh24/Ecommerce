export interface CarouselArrowsProps {
  onPrev?: () => void
  onNext?: () => void
  prevLabel?: string
  nextLabel?: string
}

export function CarouselArrows({
  onPrev,
  onNext,
  prevLabel = 'Previous items',
  nextLabel = 'Next items',
}: CarouselArrowsProps) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label={prevLabel}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-text transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-text transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  )
}
