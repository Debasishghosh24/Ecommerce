import { Card } from '@/components/ui'

export default function AdminDashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-text-muted">Seller overview and key store metrics.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <p className="text-xs text-text-muted">Total Revenue</p>
          <p className="mt-1 text-2xl font-semibold">₹0</p>
        </Card>
        <Card>
          <p className="text-xs text-text-muted">Active Orders</p>
          <p className="mt-1 text-2xl font-semibold">0</p>
        </Card>
        <Card>
          <p className="text-xs text-text-muted">Catalog Products</p>
          <p className="mt-1 text-2xl font-semibold">4</p>
        </Card>
      </div>
    </section>
  )
}
