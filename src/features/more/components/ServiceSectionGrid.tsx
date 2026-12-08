import {
  AlertCircle,
  Award,
  Bell,
  Briefcase,
  Building2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileText,
  Gift,
  Globe,
  Headset,
  Heart,
  HelpCircle,
  Home,
  IndianRupee,
  KeyRound,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Newspaper,
  Package,
  Percent,
  RefreshCw,
  RotateCcw,
  Scale,
  Settings,
  ShieldCheck,
  Smartphone,
  Store,
  Tag,
  Truck,
  User,
  UserPlus,
  Wallet,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { useNavigate } from 'react-router'
import type { MoreSection, MoreServiceItem } from '../types/more.types'
import { cn } from '@/utils/cn'

const ICON_MAP: Record<string, LucideIcon> = {
  AlertCircle,
  Award,
  Bell,
  Briefcase,
  Building2,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileText,
  Gift,
  Globe,
  Headset,
  Heart,
  HelpCircle,
  Home,
  IndianRupee,
  KeyRound,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Newspaper,
  Package,
  Percent,
  RefreshCw,
  RotateCcw,
  Scale,
  Settings,
  ShieldCheck,
  Smartphone,
  Store,
  Tag,
  Truck,
  User,
  UserPlus,
  Wallet,
  XCircle,
}

interface ServiceSectionGridProps {
  section: MoreSection
  isAuthenticated: boolean
  onJumpToFaq: () => void
}

export function ServiceSectionGrid({
  section,
  isAuthenticated,
  onJumpToFaq,
}: ServiceSectionGridProps) {
  const navigate = useNavigate()

  if (section.items.length === 0) return null

  const handleCardClick = (item: MoreServiceItem) => {
    if (item.actionType === 'faq') {
      onJumpToFaq()
      return
    }
    if (item.requiresAuth && !isAuthenticated) {
      navigate('/login', { state: { from: { pathname: item.to } } })
      return
    }
    navigate(item.to)
  }

  return (
    <section aria-labelledby={`section-${section.id}`} className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id={`section-${section.id}`}
            className="font-display text-lg font-bold text-text sm:text-xl"
          >
            {section.title}
          </h2>
          <p className="text-xs text-text-muted sm:text-sm">{section.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {section.items.map((item) => {
          const Icon = ICON_MAP[item.iconName] ?? HelpCircle
          const showSignInNote = Boolean(item.requiresAuth && !isAuthenticated)

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCardClick(item)}
              className="group flex cursor-pointer items-start gap-3.5 rounded-2xl border border-border/70 bg-surface p-4 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-semibold text-text transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <ChevronRight
                    className={cn(
                      'h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary'
                    )}
                    aria-hidden="true"
                  />
                </div>

                <p className="line-clamp-2 text-xs leading-relaxed text-text-muted">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {item.badge && (
                    <span className="rounded-full bg-accent/25 px-2 py-0.5 text-[10px] font-bold text-accent-foreground">
                      {item.badge}
                    </span>
                  )}
                  {showSignInNote && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-text-muted">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      Sign in required
                    </span>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
