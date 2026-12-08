import * as React from 'react'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InteractiveProductCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string
  logoUrl?: string
  title: string
  description: string
  price: string
}

export function InteractiveProductCard({
  className,
  imageUrl,
  logoUrl,
  title,
  description,
  price,
  style: styleProp,
  ...props
}: InteractiveProductCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const [tiltStyle, setTiltStyle] = React.useState<React.CSSProperties>({})

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top

    const rotateX = ((y - height / 2) / (height / 2)) * -8
    const rotateY = ((x - width / 2) / (width / 2)) * 8

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: 'transform 0.1s ease-out',
    })
  }

  const handleMouseLeave = () => {
    setTiltStyle({
      transform:
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease-in-out',
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        ...styleProp,
        ...tiltStyle,
      }}
      className={cn(
        'group relative aspect-[9/12] w-full max-w-[340px] rounded-3xl bg-surface shadow-lg',
        className
      )}
      {...props}
    >
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 h-full w-full rounded-3xl object-cover transition-transform duration-300 group-hover:scale-110"
        style={{ transform: 'translateZ(-20px) scale(1.1)' }}
      />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div
        className="absolute inset-0 flex flex-col p-5"
        style={{ transform: 'translateZ(40px)' }}
      >
        <div className="flex items-start justify-between rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
          <div className="flex flex-col">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-xs text-white/75">{description}</p>
          </div>
          {logoUrl ? (
            <img src={logoUrl} alt="Brand Logo" className="h-4 w-auto" />
          ) : (
            <Sparkles className="h-5 w-5 shrink-0 text-white/90" aria-hidden="true" />
          )}
        </div>

        <div className="absolute top-[108px] left-5">
          <div className="rounded-full bg-black/45 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
            {price}
          </div>
        </div>

        <div className="mt-auto flex w-full justify-center gap-2 pb-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                index === 0 ? 'bg-white' : 'bg-white/30'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
