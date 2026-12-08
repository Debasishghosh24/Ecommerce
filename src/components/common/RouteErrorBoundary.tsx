import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { Button, Card } from '@/components/ui'

export function RouteErrorBoundary() {
  const error = useRouteError()

  let title = 'Something went wrong'
  let message = 'An unexpected error occurred while loading this page.'

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`
    message = typeof error.data === 'string' ? error.data : message
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg px-4">
      <Card className="w-full max-w-md space-y-4 text-center shadow-card">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Oops
        </p>
        <h1 className="font-display text-2xl font-bold text-text">{title}</h1>
        <p className="text-xs text-text-muted sm:text-sm">{message}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button onClick={() => window.location.reload()}>Reload Page</Button>
          <Link to="/">
            <Button variant="outline">Go Home</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
