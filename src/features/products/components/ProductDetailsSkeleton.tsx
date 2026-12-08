export function ProductDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-[1360px] animate-pulse px-4 py-6 sm:px-6">
      <div className="mb-5 h-4 w-64 rounded bg-surface-muted" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:col-span-7">
          <div className="aspect-[4/4.3] rounded-2xl bg-surface-muted" />
          <div className="hidden aspect-[4/4.3] rounded-2xl bg-surface-muted md:block" />
          <div className="hidden aspect-[4/4.3] rounded-2xl bg-surface-muted md:block" />
          <div className="hidden aspect-[4/4.3] rounded-2xl bg-surface-muted md:block" />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-2">
            <div className="h-4 w-36 rounded bg-surface-muted" />
            <div className="flex gap-2.5">
              <div className="h-20 w-[72px] rounded-xl bg-surface-muted" />
              <div className="h-20 w-[72px] rounded-xl bg-surface-muted" />
              <div className="h-20 w-[72px] rounded-xl bg-surface-muted" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-surface-muted" />
            <div className="flex gap-2.5">
              <div className="h-16 w-32 rounded-xl bg-surface-muted" />
              <div className="h-16 w-32 rounded-xl bg-surface-muted" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="h-3.5 w-28 rounded bg-surface-muted" />
            <div className="h-7 w-full rounded bg-surface-muted" />
            <div className="h-6 w-32 rounded bg-surface-muted" />
          </div>

          <div className="h-10 w-48 rounded bg-surface-muted" />
          <div className="h-16 w-full rounded-2xl bg-surface-muted" />
          <div className="h-40 w-full rounded-2xl bg-surface-muted" />
        </div>
      </div>
    </div>
  )
}
