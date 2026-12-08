const tickerItems = [
  'Electronics, Groceries & Home Goods',
  'Free Same-Day Delivery Over ₹499',
  '1-Year Warranty on All Tech',
  '24/7 Dedicated Customer Care',
]

export function FeatureTicker() {
  return (
    <div className="bg-primary py-3 text-primary-foreground">
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3 px-4 text-center text-xs font-medium sm:px-6 lg:grid-cols-4">
        {tickerItems.map((item) => (
          <div key={item} className="flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
