import { X } from 'lucide-react'

interface CloseButtonProps {
  onClick: () => void
}

export function CloseButton({ onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close sign in dialog"
      className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[var(--auth-ink)] shadow-sm backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:bg-white md:h-13 md:w-13"
    >
      <X
        className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90 md:h-6 md:w-6"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </button>
  )
}
