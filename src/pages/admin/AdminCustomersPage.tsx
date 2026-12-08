import { Card } from '@/components/ui'

export default function AdminCustomersPage() {
  return (
    <section className="space-y-4">
      <h1 className="font-display text-2xl font-semibold">Customers</h1>
      <Card>
        <p className="text-sm text-text-muted">
          Customer directory and order history will live here.
        </p>
      </Card>
    </section>
  )
}
