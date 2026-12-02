import { useState, useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { m, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { PhoneFrame, BrowserFrame } from './DeviceFrame'

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
}
const SLIDE_TRANSITION = { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }
const WHILE_DRAG = { cursor: 'grabbing' as const }

interface ScreenshotCarouselProps {
  images: string[]
  title: string
  platform: 'mobile' | 'web'
}

export function ScreenshotCarousel({ images, title, platform }: ScreenshotCarouselProps) {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const Frame = platform === 'mobile' ? PhoneFrame : BrowserFrame

  // Warm the adjacent slides so a swipe or click reveals the next image immediately, but only
  // once the carousel is close to the screen: on a long page it often starts far below the fold.
  const regionRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    const el = regionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Tap or click a screenshot to read it at full size. A native dialog: Escape and the
  // backdrop close it, and focus returns to the page afterwards.
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = useState(false)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (zoomed && !dialog.open) dialog.showModal()
    if (!zoomed && dialog.open) dialog.close()
  }, [zoomed])

  useEffect(() => {
    if (!near || images.length <= 1) return
    const neighbors = [(current + 1) % images.length, (current - 1 + images.length) % images.length]
    neighbors.forEach((i) => {
      const img = new Image()
      img.src = images[i]
    })
  }, [near, current, images])

  const paginate = useCallback((dir: number) => {
    setDirection(dir)
    setCurrent((prev) => (prev + dir + images.length) % images.length)
  }, [images.length])

  const handleDragEnd = useCallback((_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeThreshold = 50
    const velocityThreshold = 500
    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      paginate(1)
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      paginate(-1)
    }
  }, [paginate])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (images.length <= 1) return
    if (e.key === 'ArrowLeft') paginate(-1)
    else if (e.key === 'ArrowRight') paginate(1)
  }, [images.length, paginate])

  const navButtonClass =
    'absolute z-10 rounded-full border border-border bg-bg-secondary p-3 text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary cursor-pointer'
  // Phone screens leave room beside the frame. Web screens use the full width, so their
  // arrows sit on the edges of the screenshot. On a phone those would cover the picture, so
  // there the arrows move down beside the dots.
  const prevPosition = platform === 'mobile' ? 'left-0' : 'left-2 hidden shadow-sm sm:block'
  const nextPosition = platform === 'mobile' ? 'right-0' : 'right-2 hidden shadow-sm sm:block'
  const smallArrowClass =
    'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-secondary text-text-secondary sm:hidden'

  return (
    <div
      ref={regionRef}
      className="flex flex-col items-center gap-4"
      role="region"
      aria-roledescription="carousel"
      aria-label={t('carousel.regionLabel', { title })}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div className="relative flex w-full items-center justify-center" aria-live="polite">
        {images.length > 1 && (
          <button type="button" onClick={() => paginate(-1)} className={`${navButtonClass} ${prevPosition}`} aria-label={t('carousel.previous')}>
            <ChevronLeft size={20} />
          </button>
        )}

        <div className={`overflow-hidden ${platform === 'mobile' ? 'w-[220px] sm:w-[280px] md:w-[320px]' : 'w-full'}`}>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <m.div
              key={current}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={SLIDE_TRANSITION}
              drag={images.length > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              style={{ touchAction: 'pan-y', cursor: 'zoom-in' }}
              whileDrag={WHILE_DRAG}
              onTap={() => setZoomed(true)}
            >
              <Frame>
                <div
                  className="relative bg-bg-tertiary"
                  style={platform === 'mobile'
                    ? { width: '100%', aspectRatio: '9 / 19.5' }
                    : { width: '100%', aspectRatio: '16 / 10' }}
                >
                  <img
                    src={images[current]}
                    alt={t('carousel.slideAlt', { title, index: current + 1 })}
                    className={`absolute inset-0 block h-full w-full ${platform === 'mobile' ? 'object-contain' : 'object-cover object-top'}`}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={t('carousel.enlarge')}
                    className="absolute bottom-2 right-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-secondary/90 text-text-secondary transition-colors hover:text-text-primary"
                  >
                    <Maximize2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </Frame>
            </m.div>
          </AnimatePresence>
        </div>

        {images.length > 1 && (
          <button type="button" onClick={() => paginate(1)} className={`${navButtonClass} ${nextPosition}`} aria-label={t('carousel.next')}>
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex max-w-full flex-wrap items-center justify-center gap-0">
          {platform === 'web' && (
            <button type="button" onClick={() => paginate(-1)} className={`mr-2 ${smallArrowClass}`} aria-label={t('carousel.previous')}>
              <ChevronLeft size={18} />
            </button>
          )}
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              className="p-3 cursor-pointer"
              aria-label={t('carousel.goToSlide', { index: i + 1 })}
              aria-current={i === current ? true : undefined}
            >
              <div className={`h-2 rounded-full transition-[background-color,width] duration-300 ${i === current ? 'w-6 bg-accent-gold' : 'w-2 bg-border hover:bg-text-tertiary'}`} />
            </button>
          ))}
          {platform === 'web' && (
            <button type="button" onClick={() => paginate(1)} className={`ml-2 ${smallArrowClass}`} aria-label={t('carousel.next')}>
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setZoomed(false)}
        onClick={() => setZoomed(false)}
        aria-label={t('carousel.slideAlt', { title, index: current + 1 })}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-black/80"
      >
        {zoomed && (
          // A wide web screenshot on an upright phone would be no bigger than on the page, so it
          // is shown taller than the screen is wide and the reader pans sideways.
          <div className="flex h-full w-full items-center overflow-auto p-2 sm:p-6">
            <img
              src={images[current]}
              alt={t('carousel.slideAlt', { title, index: current + 1 })}
              className={`mx-auto rounded-md object-contain ${platform === 'web' ? 'max-w-none' : 'max-h-full max-w-full'}`}
              style={platform === 'web' ? { width: 'max(min(100%, 150dvh), 110dvh)' } : undefined}
            />
          </div>
        )}
        <button
          type="button"
          onClick={() => setZoomed(false)}
          aria-label={t('carousel.close')}
          className="fixed right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </dialog>
    </div>
  )
}
