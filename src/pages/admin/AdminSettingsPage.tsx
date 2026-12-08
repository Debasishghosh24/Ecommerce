import { Card } from '@/components/ui'

export default function AdminSettingsPage() {
  return (
    <section className="space-y-4">
      <h1 className="font-display text-2xl font-semibold">Settings</h1>
      <Card>
        <p className="text-sm text-text-muted">
          Store profile, shipping, and tax configuration will live here.
        </p>
      </Card>
    </section>
  )
}
