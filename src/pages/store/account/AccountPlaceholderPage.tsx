import { useState, type FormEvent } from 'react'
import {
  Bell,
  Coins,
  CreditCard,
  FileBadge,
  Gift,
  MapPin,
  Package,
  Plus,
  Smartphone,
  Sparkles,
  Star,
  Tag,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router'
import { Button, Input } from '@/components/ui'
import { AccountLayout } from '@/features/account/components/AccountLayout'
import {
  deleteLocalAddress,
  getSavedAddresses,
  getSavedCoupons,
  getSavedOrders,
  saveLocalAddress,
  type SavedAddress,
} from '@/features/account/services/account.service'
import { formatINR } from '@/utils/currency'

export type AccountSectionKey =
  | 'orders'
  | 'coupons'
  | 'supercoin'
  | 'plus-zone'
  | 'payments'
  | 'addresses'
  | 'gift-cards'
  | 'notifications'
  | 'pan-card'
  | 'upi'
  | 'reviews'

const SECTION_META: Record<
  AccountSectionKey,
  {
    title: string
    subtitle: string
    emptyTitle: string
    emptyDescription: string
    ctaLabel: string
    ctaTo: string
    icon: LucideIcon
  }
> = {
  orders: {
    title: 'My Orders',
    subtitle: 'Track active shipments, returns, and GST invoices',
    emptyTitle: 'No recent orders yet',
    emptyDescription:
      'Once you place an order on MegaMart, you can track delivery milestones and view order details right here.',
    ctaLabel: 'Start Shopping',
    ctaTo: '/shop',
    icon: Package,
  },
  coupons: {
    title: 'My Coupons',
    subtitle: 'Available promo codes and instant checkout discounts',
    emptyTitle: 'No saved coupons in your wallet',
    emptyDescription:
      'Browse Deal of the Day and seasonal MegaMart offers for instant savings without a code.',
    ctaLabel: 'Explore Deals',
    ctaTo: '/deals',
    icon: Tag,
  },
  supercoin: {
    title: 'MegaMart Supercoin',
    subtitle: 'Earn coins on every eligible purchase and redeem rewards',
    emptyTitle: 'Supercoin balance: 120 Coins',
    emptyDescription:
      'Place an eligible prepaid order to keep earning MegaMart Supercoins.',
    ctaLabel: 'Browse Store',
    ctaTo: '/shop',
    icon: Coins,
  },
  'plus-zone': {
    title: 'MegaMart Plus Zone',
    subtitle: 'Priority express shipping & early access to launches',
    emptyTitle: 'Welcome to MegaMart Plus Zone',
    emptyDescription:
      'Enjoy free express delivery on orders ₹499+ and priority access to upcoming electronics launches.',
    ctaLabel: 'Explore Electronics',
    ctaTo: '/category/electronics',
    icon: Sparkles,
  },
  payments: {
    title: 'Saved Cards & Wallet',
    subtitle: 'Manage tokenized debit and credit cards for faster checkout',
    emptyTitle: 'No saved cards yet',
    emptyDescription:
      'Cards are tokenized securely at checkout in compliance with RBI guidelines.',
    ctaLabel: 'Go to Checkout',
    ctaTo: '/checkout',
    icon: CreditCard,
  },
  addresses: {
    title: 'Manage Addresses',
    subtitle: 'Save home and office delivery addresses',
    emptyTitle: 'No saved addresses yet',
    emptyDescription:
      'Add a delivery address below for faster one-tap checkout.',
    ctaLabel: 'Update Profile',
    ctaTo: '/account/profile',
    icon: MapPin,
  },
  'gift-cards': {
    title: 'Gift Cards',
    subtitle: 'Current Gift Card Balance: ₹0',
    emptyTitle: 'No active gift cards',
    emptyDescription:
      'Redeem a MegaMart Gift Card code here to add instant store credit to your account.',
    ctaLabel: 'Shop MegaMart',
    ctaTo: '/shop',
    icon: Gift,
  },
  notifications: {
    title: 'All Notifications',
    subtitle: 'Order alerts, dispatch updates, and price-drop notices',
    emptyTitle: "You're all caught up",
    emptyDescription:
      'Important updates about your orders and saved items will appear here.',
    ctaLabel: 'Back to Profile',
    ctaTo: '/account/profile',
    icon: Bell,
  },
  'pan-card': {
    title: 'PAN Card Information',
    subtitle: 'Optional KYC for high-value electronics & GST billing',
    emptyTitle: 'No PAN details submitted',
    emptyDescription:
      'PAN verification is only required for select high-value orders above ₹2,00,000.',
    ctaLabel: 'Back to Profile',
    ctaTo: '/account/profile',
    icon: FileBadge,
  },
  upi: {
    title: 'Saved UPI',
    subtitle: 'Manage linked UPI IDs for instant one-tap payments',
    emptyTitle: 'No saved UPI IDs yet',
    emptyDescription:
      'Select UPI at checkout to pay instantly with Google Pay, PhonePe, Paytm, or BHIM.',
    ctaLabel: 'Go to Cart',
    ctaTo: '/cart',
    icon: Smartphone,
  },
  reviews: {
    title: 'My Reviews & Ratings',
    subtitle: 'Reviews you have shared on purchased products',
    emptyTitle: 'No reviews submitted yet',
    emptyDescription:
      'After receiving an order, share your experience to help other MegaMart shoppers.',
    ctaLabel: 'Browse Products',
    ctaTo: '/shop',
    icon: Star,
  },
}

interface AccountPlaceholderPageProps {
  section: AccountSectionKey
}

export default function AccountPlaceholderPage({
  section,
}: AccountPlaceholderPageProps) {
  const meta = SECTION_META[section]
  const Icon = meta.icon

  const orders = section === 'orders' ? getSavedOrders() : []
  const coupons = section === 'coupons' ? getSavedCoupons() : []
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    section === 'addresses' ? getSavedAddresses() : []
  )
  const [showAddrForm, setShowAddrForm] = useState(false)
  const [label, setLabel] = useState('Home')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [line1, setLine1] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !line1.trim() || !pincode.trim()) return
    const next = saveLocalAddress({
      label: label.trim() || 'Home',
      fullName: fullName.trim(),
      phone: phone.trim(),
      line1: line1.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
    })
    setAddresses(next)
    setShowAddrForm(false)
    setFullName('')
    setPhone('')
    setLine1('')
    setCity('')
    setPincode('')
  }

  return (
    <AccountLayout>
      <section className="space-y-6 rounded-2xl border border-border/80 bg-surface p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h1 className="font-display text-lg font-bold text-text sm:text-xl">
              {meta.title}
            </h1>
            <p className="mt-1 text-xs text-text-muted sm:text-sm">{meta.subtitle}</p>
          </div>

          {section === 'addresses' && (
            <Button
              variant="primary"
              size="sm"
              className="rounded-full"
              onClick={() => setShowAddrForm((p) => !p)}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Address</span>
            </Button>
          )}
        </div>

        {/* Orders view */}
        {section === 'orders' && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <article
                key={order.id}
                className="space-y-3 rounded-2xl border border-border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3 text-xs">
                  <div>
                    <span className="font-bold text-text">Order #{order.id}</span>
                    <span className="ml-2 text-text-muted">Placed on {order.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-success/10 px-2.5 py-0.5 font-semibold text-success">
                      {order.status}
                    </span>
                    <span className="font-bold text-text tabular-nums">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-10 rounded-lg bg-surface-muted object-contain p-1"
                        />
                        <span className="font-medium text-text">
                          {item.name} × {item.quantity}
                        </span>
                      </div>
                      <span className="text-text-muted tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : section === 'coupons' && coupons.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {coupons.map((coupon) => (
              <div
                key={coupon.code}
                className="space-y-2 rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-primary px-2.5 py-1 text-xs font-bold tracking-wider text-primary-foreground">
                    {coupon.code}
                  </span>
                  <span className="text-[11px] text-text-muted">
                    Valid till {coupon.validUntil}
                  </span>
                </div>
                <p className="text-sm font-semibold text-text">{coupon.title}</p>
                <p className="text-xs text-text-muted">{coupon.discountText}</p>
              </div>
            ))}
          </div>
        ) : section === 'addresses' ? (
          <div className="space-y-4">
            {showAddrForm && (
              <form
                onSubmit={handleAddAddress}
                className="space-y-4 rounded-2xl border border-border bg-bg p-4"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    label="Label (Home / Work)"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                  />
                  <Input
                    label="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <Input
                    label="Mobile"
                    value={phone}
                    maxLength={10}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  />
                </div>
                <Input
                  label="Address Line"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  required
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <Input
                    label="PIN Code"
                    value={pincode}
                    maxLength={6}
                    onChange={(e) => setPincode(e.target.value.replace(/[^0-9]/g, ''))}
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" variant="primary" size="sm">
                    Save Address
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddrForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {addresses.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted/40 p-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h2 className="text-sm font-semibold text-text">{meta.emptyTitle}</h2>
                <p className="max-w-md text-xs leading-relaxed text-text-muted">
                  {meta.emptyDescription}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-border p-4"
                  >
                    <div className="space-y-1 text-xs">
                      <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-primary">
                        {addr.label}
                      </span>
                      <p className="text-sm font-semibold text-text">{addr.fullName}</p>
                      <p className="text-text-muted">
                        {addr.line1}, {addr.city} – {addr.pincode}
                      </p>
                      {addr.phone && <p className="text-text-muted">+91 {addr.phone}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => setAddresses(deleteLocalAddress(addr.id))}
                      aria-label={`Delete ${addr.label} address`}
                      className="cursor-pointer rounded-lg p-1.5 text-text-muted hover:bg-danger/10 hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted/40 p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h2 className="text-sm font-semibold text-text">{meta.emptyTitle}</h2>
            <p className="max-w-md text-xs leading-relaxed text-text-muted">
              {meta.emptyDescription}
            </p>
            <Link to={meta.ctaTo}>
              <Button variant="primary" size="sm" className="mt-2 rounded-full px-6">
                {meta.ctaLabel}
              </Button>
            </Link>
          </div>
        )}
      </section>
    </AccountLayout>
  )
}
