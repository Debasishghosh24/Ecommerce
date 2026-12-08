import { Card } from '@/components/ui'

export default function AdminOrdersPage() {
  return (
    <section className="space-y-4">
      <h1 className="font-display text-2xl font-semibold">Orders</h1>
      <Card>
        <p className="text-sm text-text-muted">
          Order fulfillment queue and status updates will live here.
        </p>
      </Card>
    </section>
  )
}
