import { cn } from '@/utils/cn'

export type CountdownTone = 'lime' | 'amber' | 'rose' | 'teal'

export interface CountdownBoxProps {
  value: number
  label: string
  tone?: CountdownTone
}

const toneClasses: Record<CountdownTone, string> = {
  lime: 'bg-[#A3E635] text-[#0B4F4A]',
  amber: 'bg-[#FDE047] text-[#111827]',
  rose: 'bg-[#FBCFE8] text-[#111827]',
  teal: 'bg-[#99F6E4] text-[#0B4F4A]',
}

export function CountdownBox({ value, label, tone = 'lime' }: CountdownBoxProps) {
  const formatted = String(value).padStart(2, '0')

  return (
    <div
      className={cn(
        'flex min-w-[68px] flex-col items-center justify-center rounded-lg px-3 py-3 shadow-xs sm:min-w-[76px]',
        toneClasses[tone]
      )}
    >
      <span className="text-xl font-bold leading-none sm:text-2xl">{formatted}</span>
      <span className="mt-1 text-[11px] font-medium uppercase tracking-wider opacity-80">
        {label}
      </span>
    </div>
  )
}
