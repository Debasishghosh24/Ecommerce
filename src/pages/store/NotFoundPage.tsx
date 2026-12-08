import { Link } from 'react-router'
import { Button, Card } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-md py-16 text-center">
      <Card className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">404</p>
        <h1 className="font-display text-2xl font-semibold">Page not found</h1>
        <p className="text-sm text-text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/">
          <Button>Return Home</Button>
        </Link>
      </Card>
    </section>
  )
}
