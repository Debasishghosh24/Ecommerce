import { useState, type FormEvent } from 'react'
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { Button, Card, Input } from '@/components/ui'
import {
  createLocalOrder,
  getSavedAddresses,
} from '@/features/account/services/account.service'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useCartStore } from '@/store/cartStore'
import { formatINR } from '@/utils/currency'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { user, displayName, isAuthenticated, openAuthModal } = useAuth()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const savedAddresses = getSavedAddresses()
  const defaultAddr = savedAddresses[0]

  const [fullName, setFullName] = useState(displayName !== 'Guest' ? displayName : '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [addressLine, setAddressLine] = useState(defaultAddr?.line1 ?? '')
  const [city, setCity] = useState(defaultAddr?.city ?? '')
  const [pincode, setPincode] = useState(defaultAddr?.pincode ?? '')
  const [error, setError] = useState<string | null>(null)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 49
  const total = subtotal + deliveryFee

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return

    if (!isAuthenticated) {
      openAuthModal('login')
      return
    }

    if (
      fullName.trim().length < 2 ||
      !/^[6-9]\d{9}$/.test(phone.trim()) ||
      addressLine.trim().length < 5 ||
      !/^\d{6}$/.test(pincode.trim())
    ) {
      setError('Please enter your name, 10-digit mobile, address, and 6-digit pin code.')
      return
    }

    setError(null)
    createLocalOrder(
      items,
      total,
      `${fullName.trim()}, ${addressLine.trim()}, ${city.trim()} - ${pincode.trim()}`
    )
    clearCart()
    navigate('/account/orders', { replace: true })
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <Card className="space-y-4 text-center">
          <h1 className="font-display text-2xl font-semibold">Your bag is empty</h1>
          <p className="text-sm text-text-muted">
            Add items to your cart before proceeding to checkout.
          </p>
          <Link to="/shop">
            <Button variant="primary">Browse Products</Button>
          </Link>
        </Card>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1140px] space-y-6 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">Checkout</h1>
        <Link to="/cart" className="text-xs font-semibold text-primary hover:underline">
          ← Back to Cart
        </Link>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
      >
        <Card className="space-y-4 lg:col-span-7">
          <div className="flex items-center gap-2 text-sm font-bold text-text">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Delivery Address</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Aarav Sen"
            />
            <Input
              label="10-Digit Mobile"
              value={phone}
              maxLength={10}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="9876543210"
            />
          </div>

          <Input
            label="Street Address / Flat / Landmark"
            value={addressLine}
            onChange={(e) => setAddressLine(e.target.value)}
            placeholder="42 Park Street, Near Metro Gate 2"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Kolkata"
            />
            <Input
              label="PIN Code"
              value={pincode}
              maxLength={6}
              onChange={(e) => setPincode(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="700016"
            />
          </div>

          {error && <p className="text-xs font-medium text-danger">{error}</p>}
        </Card>

        <Card className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-base font-bold text-text">
            Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
          </h2>

          <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-11 w-11 shrink-0 rounded-lg bg-surface-muted object-contain p-1"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-text">{item.name}</p>
                    <p className="text-text-muted">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="shrink-0 font-semibold text-text tabular-nums">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-border pt-3 text-xs">
            <div className="flex justify-between text-text-muted">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-text-muted">
              <span>Delivery</span>
              <span className="font-semibold text-success">
                {deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-text">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(total)}</span>
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Place Order ({formatINR(total)})</span>
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>100% Buyer Protection · Cash on Delivery & UPI Ready</span>
          </p>
        </Card>
      </form>
    </section>
  )
}
