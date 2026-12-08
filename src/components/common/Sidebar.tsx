import { Link, NavLink } from 'react-router'
import { Button } from '@/components/ui'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

const adminLinks = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products', end: false },
  { to: '/admin/orders', label: 'Orders', end: false },
  { to: '/admin/customers', label: 'Customers', end: false },
  { to: '/admin/settings', label: 'Settings', end: false },
]

export function Sidebar() {
  const isOpen = useUIStore((state) => state.isAdminSidebarOpen)
  const setOpen = useUIStore((state) => state.setAdminSidebarOpen)

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}
      <aside
        aria-label="Admin navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface p-5 transition-transform lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/admin"
            onClick={() => setOpen(false)}
            className="font-display text-lg font-semibold text-text"
          >
            ATELIER Admin
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpen(false)}
            className="lg:hidden"
            aria-label="Close sidebar"
          >
            Close
          </Button>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {adminLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-muted hover:bg-surface-muted hover:text-text'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border pt-4">
          <Link to="/" onClick={() => setOpen(false)}>
            <Button variant="outline" size="sm" fullWidth>
              Back to Storefront
            </Button>
          </Link>
        </div>
      </aside>
    </>
  )
}
