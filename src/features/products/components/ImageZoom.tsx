import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '@/utils/cn'

const ZOOM_FACTOR = 2.5

function getHighResUrl(src: string): string {
  if (!src.includes('images.unsplash.com')) return src
  try {
    const url = new URL(src)
    const currentW = Number(url.searchParams.get('w') ?? '0')
    if (!currentW || currentW < 1500) {
      url.searchParams.set('w', '1600')
    }
    url.searchParams.set('q', '90')
    return url.toString()
  } catch {
    return src
  }
}

interface ZoomState {
  lensLeft: number
  lensTop: number
  lensW: number
  lensH: number
  relX: number
  relY: number
  imgW: number
  imgH: number
  panelLeft: number
  panelTop: number
  panelW: number
  panelH: number
}

interface ImageZoomProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  onOpenViewer?: () => void
  children?: React.ReactNode
}

export function ImageZoom({
  src,
  alt,
  className,
  imgClassName,
  onOpenViewer,
  children,
}: ImageZoomProps) {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [zoomState, setZoomState] = useState<ZoomState | null>(null)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    const sync = () => setIsTouchDevice(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const highResSrc = getHighResUrl(src)

  const computeZoom = useCallback((clientX: number, clientY: number) => {
    const container = containerRef.current
    const img = imgRef.current
    if (!container || !img || !img.naturalWidth || !img.naturalHeight) {
      setZoomState(null)
      return
    }

    const containerRect = container.getBoundingClientRect()
    const boxRect = img.getBoundingClientRect()

    // Compute the actual rendered image rect inside object-contain
    const naturalRatio = img.naturalWidth / img.naturalHeight
    const boxRatio = boxRect.width / boxRect.height

    let imgW: number
    let imgH: number
    let offsetX = 0
    let offsetY = 0

    if (naturalRatio > boxRatio) {
      imgW = boxRect.width
      imgH = boxRect.width / naturalRatio
      offsetY = (boxRect.height - imgH) / 2
    } else {
      imgH = boxRect.height
      imgW = boxRect.height * naturalRatio
      offsetX = (boxRect.width - imgW) / 2
    }

    const imgLeft = boxRect.left + offsetX
    const imgTop = boxRect.top + offsetY

    // Hide lens & panel when cursor is over empty object-contain space
    const isInsideImage =
      clientX >= imgLeft &&
      clientX <= imgLeft + imgW &&
      clientY >= imgTop &&
      clientY <= imgTop + imgH

    if (!isInsideImage) {
      setZoomState(null)
      return
    }

    // Panel sits to the right of the main image, ~same height as the container
    const gap = 16
    const panelLeft = containerRect.right + gap
    const availableRight = window.innerWidth - panelLeft - 16
    if (availableRight < 260) {
      setZoomState(null)
      return
    }

    const panelH = Math.min(Math.round(containerRect.height), window.innerHeight - 32)
    const panelW = Math.min(panelH, availableRight)
    const panelTop = Math.max(
      16,
      Math.min(Math.round(containerRect.top), window.innerHeight - panelH - 16)
    )

    // Lens size matches the zoom panel ratio at ZOOM_FACTOR (2.5x)
    const rawLensW = panelW / ZOOM_FACTOR
    const rawLensH = panelH / ZOOM_FACTOR
    const fitScale = Math.min(1, imgW / rawLensW, imgH / rawLensH)
    const lensW = rawLensW * fitScale
    const lensH = rawLensH * fitScale

    const clampedLeft = Math.max(
      imgLeft,
      Math.min(clientX - lensW / 2, imgLeft + imgW - lensW)
    )
    const clampedTop = Math.max(
      imgTop,
      Math.min(clientY - lensH / 2, imgTop + imgH - lensH)
    )

    setZoomState({
      lensLeft: clampedLeft - containerRect.left,
      lensTop: clampedTop - containerRect.top,
      lensW,
      lensH,
      relX: clampedLeft - imgLeft,
      relY: clampedTop - imgTop,
      imgW,
      imgH,
      panelLeft,
      panelTop,
      panelW,
      panelH,
    })
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouchDevice || e.pointerType === 'touch') return
    computeZoom(e.clientX, e.clientY)
  }

  const handlePointerLeave = () => {
    setZoomState(null)
  }

  return (
    <>
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onOpenViewer}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpenViewer?.()
          }
        }}
        aria-label={`Open ${alt} full-screen viewer`}
        className={cn('relative select-none', className)}
      >
        {children}

        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={src}
            ref={imgRef}
            src={src}
            alt={alt}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            draggable={false}
            className={imgClassName}
          />
        </AnimatePresence>

        {/* Semi-transparent square lens following cursor inside actual displayed image */}
        {!isTouchDevice && zoomState && (
          <div
            aria-hidden="true"
            style={{
              left: zoomState.lensLeft,
              top: zoomState.lensTop,
              width: zoomState.lensW,
              height: zoomState.lensH,
            }}
            className="pointer-events-none absolute z-10 rounded-md border border-primary/70 bg-primary/15 shadow-xs backdrop-blur-[0.5px]"
          />
        )}
      </div>

      {/* Zoom panel rendered in a portal with high z-index */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {!isTouchDevice && zoomState && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                style={{
                  left: zoomState.panelLeft,
                  top: zoomState.panelTop,
                  width: zoomState.panelW,
                  height: zoomState.panelH,
                }}
                aria-hidden="true"
                className="pointer-events-none fixed z-[9999] overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
              >
                <img
                  src={highResSrc}
                  alt=""
                  draggable={false}
                  style={{
                    width: zoomState.imgW * ZOOM_FACTOR,
                    height: zoomState.imgH * ZOOM_FACTOR,
                    maxWidth: 'none',
                    maxHeight: 'none',
                    transform: `translate3d(${-zoomState.relX * ZOOM_FACTOR}px, ${-zoomState.relY * ZOOM_FACTOR}px, 0)`,
                  }}
                  className="pointer-events-none block will-change-transform"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
