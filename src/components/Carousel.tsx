import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const AUTOPLAY_MS = 4000
const TRANSITION_MS = 500
const SWIPE_THRESHOLD_PX = 50
const DRAG_START_PX = 6

// 3 cards with a 17px gap on wide screens, 1 card (12px gap) at 700px and below.
const isWideLayout = () =>
  typeof window === 'undefined' || window.matchMedia('(min-width: 701px)').matches
const getCardsPerView = () => (isWideLayout() ? 3 : 1)
const getGap = () => (isWideLayout() ? 17 : 12)

const navButtonClasses =
  'grid size-10 place-items-center rounded-full border border-line bg-white text-blue transition hover:border-blue hover:bg-blue hover:text-white'

type CarouselProps<T> = {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  ariaLabel: string
  itemLabel?: string
}

/**
 * Infinite carousel with autoplay, mouse drag, touch swipe, arrow buttons and
 * keyboard arrows. Clones a view's worth of cards at each end so looping is
 * seamless.
 */
export default function Carousel<T>({
  items,
  getKey,
  renderItem,
  ariaLabel,
  itemLabel = 'item',
}: CarouselProps<T>) {
  const itemCount = items.length

  const viewportRef = useRef<HTMLDivElement>(null)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView)
  const [gap, setGap] = useState(getGap)
  // Real index of the left-most visible card. It briefly goes past either end
  // (onto the cloned cards) and is wrapped back without animation.
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [dragOffset, setDragOffset] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const isAnimating = useRef(false)
  const suppressClick = useRef(false)
  const drag = useRef<{
    pointerId: number
    startX: number
    startY: number
    horizontal: boolean | null
  } | null>(null)

  const canSlide = itemCount > cardsPerView
  const perView = canSlide ? cardsPerView : Math.max(1, Math.min(cardsPerView, itemCount))
  const cloneCount = canSlide ? perView : 0
  const slides = canSlide
    ? [...items.slice(-cloneCount), ...items, ...items.slice(0, cloneCount)]
    : items
  const cardWidth = viewportWidth > 0 ? (viewportWidth - gap * (perView - 1)) / perView : 0
  const step = cardWidth + gap

  // Track the viewport width and how many cards fit side by side.
  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const update = () => {
      setViewportWidth(viewport.clientWidth)
      setCardsPerView(getCardsPerView())
      setGap(getGap())
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [itemCount])

  // Start over when the layout changes.
  useEffect(() => {
    isAnimating.current = false
    setAnimate(false)
    setIndex(0)
  }, [cardsPerView, itemCount])

  // Turn transitions back on once an instant jump has been painted.
  useEffect(() => {
    if (animate) return
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAnimate(true))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [animate])

  const goTo = useCallback(
    (nextIndex: number) => {
      if (!canSlide || isAnimating.current) return
      isAnimating.current = true
      setAnimate(true)
      setIndex(nextIndex)
    },
    [canSlide],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  // After sliding onto a cloned card, jump silently to the matching real one.
  const settle = useCallback(() => {
    isAnimating.current = false
    if (itemCount > 0 && (index >= itemCount || index < 0)) {
      setAnimate(false)
      setIndex(((index % itemCount) + itemCount) % itemCount)
    }
  }, [index, itemCount])

  // Fallback in case `transitionend` never fires (e.g. background tab).
  useEffect(() => {
    if (!isAnimating.current) return
    const timer = window.setTimeout(settle, TRANSITION_MS + 150)
    return () => window.clearTimeout(timer)
  }, [index, settle])

  // Autoplay — pauses on hover and while dragging.
  useEffect(() => {
    if (!canSlide || isHovered || isDragging) return
    const timer = window.setInterval(() => {
      if (!document.hidden) next()
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [canSlide, isHovered, isDragging, next])

  // Manual swipe / drag for mouse, touch and pen.
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false
    if (!canSlide || isAnimating.current) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      horizontal: null,
    }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current || current.pointerId !== event.pointerId) return
    const dx = event.clientX - current.startX
    const dy = event.clientY - current.startY

    if (current.horizontal === null) {
      if (Math.abs(dx) < DRAG_START_PX && Math.abs(dy) < DRAG_START_PX) return
      // Horizontal gesture swipes the carousel; vertical lets the page scroll.
      if (Math.abs(dx) <= Math.abs(dy)) {
        drag.current = null
        return
      }
      current.horizontal = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setIsDragging(true)
    }
    setDragOffset(dx)
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current || current.pointerId !== event.pointerId) return
    drag.current = null
    if (!current.horizontal) return

    // A drag shouldn't also count as a click on a link inside the card.
    suppressClick.current = true
    const dx = event.clientX - current.startX
    setIsDragging(false)
    setDragOffset(0)
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && step > 0) {
      // Long drags move several cards, up to one full view.
      const cards = Math.max(1, Math.min(perView, Math.round(Math.abs(dx) / step)))
      goTo(index + (dx < 0 ? cards : -cards))
    }
  }

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return
    suppressClick.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  if (itemCount === 0) return null

  const translateX = -(index + cloneCount) * step + dragOffset
  const activeIndex = ((index % itemCount) + itemCount) % itemCount

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') next()
        if (event.key === 'ArrowLeft') prev()
      }}
    >
      <div ref={viewportRef} className="-my-3 overflow-hidden py-3">
        <div
          className={`flex select-none ${canSlide ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
          style={{
            gap: `${gap}px`,
            transform: `translate3d(${translateX}px, 0, 0)`,
            transition: animate && !isDragging ? `transform ${TRANSITION_MS}ms ease` : 'none',
            touchAction: 'pan-y',
          }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === 'transform') {
              settle()
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          {slides.map((item, slideIndex) => {
            const hidden =
              slideIndex < index + cloneCount || slideIndex >= index + cloneCount + perView
            return (
              <div
                key={`${getKey(item)}-${slideIndex}`}
                className="shrink-0"
                style={{
                  width:
                    cardWidth > 0
                      ? `${cardWidth}px`
                      : `calc((100% - ${gap * (perView - 1)}px) / ${perView})`,
                }}
                aria-hidden={hidden}
                inert={hidden}
              >
                {renderItem(item)}
              </div>
            )
          })}
        </div>
      </div>

      {canSlide && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            className={navButtonClasses}
            aria-label={`Previous ${itemLabel}`}
            onClick={prev}
          >
            <ChevronLeft size={20} />
          </button>
          <span className="min-w-16 text-center text-sm text-muted" aria-live="polite">
            {activeIndex + 1} / {itemCount}
          </span>
          <button
            type="button"
            className={navButtonClasses}
            aria-label={`Next ${itemLabel}`}
            onClick={next}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}
