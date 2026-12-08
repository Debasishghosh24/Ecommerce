import { useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router'
import { Button, Card, Input } from '@/components/ui'
import { BRAND_EMAIL } from '@/utils/brand'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ??
    '/account/profile'

  const handleDemoLogin = async () => {
    localStorage.setItem('auth_token', 'demo-seller-token')
    await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
    navigate(from, { replace: true })
  }

  return (
    <section className="mx-auto max-w-md py-8">
      <Card className="space-y-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold">Sign in</h1>
          <p className="text-sm text-text-muted">
            Access your customer account or seller admin dashboard.
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Email" type="email" placeholder={BRAND_EMAIL} />
          <Input label="Password" type="password" placeholder="••••••••" />
          <Button type="button" fullWidth onClick={handleDemoLogin}>
            Sign in to MegaMart (Demo)
          </Button>
        </form>
      </Card>
    </section>
  )
}
