import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { m, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { NAV_LINKS } from '../../utils/constants'
import { cn } from '../../utils/cn'
import { useTheme } from '../../hooks/useTheme'
import { useHydrated } from '../../hooks/useHydrated'
import { LanguageLinks } from '../ui/LanguageLinks'
import { Logo } from '../ui/Logo'
import { useLocalizedPath } from '../../i18n/useLocalizedPath'
import { PREFIXED_LANGUAGES } from '../../i18n/localeRoutes'

type NavLink = { key: string; path: string; sections: readonly string[] }
const LINKS: readonly NavLink[] = NAV_LINKS

// The path without its language prefix: /fr/direct/padel-clubs -> /direct/padel-clubs.
function withoutLanguage(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean)
  if ((PREFIXED_LANGUAGES as readonly string[]).includes(segments[0] ?? '')) segments.shift()
  return `/${segments.join('/')}`
}

const splitHash = (path: string): [string, string] => {
  const i = path.indexOf('#')
  return i === -1 ? [path, ''] : [path.slice(0, i), path.slice(i)]
}

const MOBILE_DRAWER_INITIAL = { x: '100%' }
const MOBILE_DRAWER_ANIMATE = { x: 0 }
const MOBILE_DRAWER_EXIT = { x: '100%' }
const MOBILE_DRAWER_TRANSITION = { type: 'spring' as const, stiffness: 300, damping: 30 }
const MOBILE_BACKDROP_INITIAL = { opacity: 0 }
const MOBILE_BACKDROP_ANIMATE = { opacity: 1 }
const MOBILE_BACKDROP_EXIT = { opacity: 0 }
const MOBILE_LINK_INITIAL = { opacity: 0, x: 20 }
const MOBILE_LINK_ANIMATE = { opacity: 1, x: 0 }
const MOBILE_LINK_EXIT = { opacity: 0, x: 20 }
const MOBILE_LINK_TRANSITIONS = NAV_LINKS.map((_, i) => ({
  delay: i * 0.05,
  duration: 0.3,
}))
const INDICATOR_TRANSITION = { type: 'spring' as const, stiffness: 350, damping: 30 }
const BACKDROP_TRANSITION = { duration: 0.2 }

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { t } = useTranslation()
  const localize = useLocalizedPath()
  const trimSlash = (path: string) => path.replace(/\/+$/, '')
  const currentPath = trimSlash(location.pathname)
  const barePath = withoutLanguage(currentPath)
  // A link with a hash (Prices) is current only on its own anchor; then the page link
  // (Booking pages) steps aside. Otherwise a link is current on its sections and their children.
  // The prerendered HTML has no hash, so the hash only counts once hydration is done.
  const hydrated = useHydrated()
  const hashLink = LINKS.find((link) => {
    const [path, hash] = splitHash(link.path)
    return hydrated && hash !== '' && barePath === path && location.hash === hash
  })
  const isActive = (link: NavLink) =>
    hashLink
      ? link === hashLink
      : link.sections.some((section) => barePath === section || barePath.startsWith(`${section}/`))
  const { theme, toggleTheme } = useTheme()
  const isPrivateWalkthroughRoute =
    currentPath === '/beit-toureef-walkthrough' || currentPath === '/beit-toureef-poc'
  const isPocLight = isPrivateWalkthroughRoute && theme === 'light'
  const logoAccent = isPrivateWalkthroughRoute ? (isPocLight ? '#7A5B22' : '#E9C56F') : undefined

  useEffect(() => {
    let ticking = false
    let rafId: number
    const onScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(() => {
          setScrolled(prev => {
            const next = window.scrollY > 50
            return prev === next ? prev : next
          })
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const drawerRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobile()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, closeMobile])

  // Focus trap + restore focus on close
  useEffect(() => {
    if (!mobileOpen) return
    previousFocusRef.current = document.activeElement as HTMLElement | null

    // Focus first focusable element in drawer
    const timer = requestAnimationFrame(() => {
      const drawer = drawerRef.current
      if (!drawer) return
      const focusable = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length > 0) focusable[0].focus()
    })

    // Trap focus within drawer
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const drawer = drawerRef.current
      if (!drawer) return
      const focusable = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(timer)
      document.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [mobileOpen])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-accent-gold focus:text-bg-primary focus:px-4 focus:py-2 focus:rounded">
        {t('nav.skipToContent')}
      </a>
      <nav
        aria-label={t('nav.mainNav')}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow] duration-300',
          mobileOpen && 'z-30 md:z-40',
          isPrivateWalkthroughRoute
            ? isPocLight
              ? 'bg-[#F7F1E8]/95 border-b border-[#D8CAB5] shadow-sm shadow-[#4E3E27]/10 backdrop-blur-md'
              : 'bg-[#11130F]/95 border-b border-[#EEE1C6]/12 shadow-lg shadow-black/20 backdrop-blur-md'
            : scrolled ? 'glass-strong border-b border-border/50 shadow-sm' : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="mx-auto max-w-[1200px] px-6 py-3 md:py-4 flex items-center justify-between">
          <Link
            to={localize('/')}
            className={cn(
              'inline-flex min-h-11 items-center transition-opacity hover:opacity-75 no-underline',
              isPrivateWalkthroughRoute
                ? isPocLight ? 'text-[#252017]' : 'text-[#FFF8EA]'
                : 'text-text-primary',
            )}
          >
            <Logo className="h-5 md:h-6" accent={logoAccent} />
          </Link>

          <div className="hidden md:flex items-center gap-2.5 min-[860px]:gap-4 lg:gap-8">
            {LINKS.map((link) => {
              const active = isActive(link)
              // Contact is the one action in the bar: a small button, except on the private
              // walkthrough, which keeps its own palette.
              const asButton = link.key === 'contact' && !isPrivateWalkthroughRoute
              return (
                <Link
                  key={link.key}
                  to={localize(link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center whitespace-nowrap text-sm font-medium transition-colors duration-200 no-underline relative',
                    asButton
                      ? 'min-h-9 rounded-full border border-accent-gold bg-accent-gold px-4 text-text-inverse hover:border-accent-gold-hover hover:bg-accent-gold-hover'
                      : 'min-h-11',
                    !asButton && (isPrivateWalkthroughRoute
                      ? isPocLight
                        ? active ? 'text-[#252017] font-semibold' : 'text-[#6B6258] hover:text-[#252017]'
                        : active ? 'text-[#FFF8EA] font-semibold' : 'text-[#D9D0C4] hover:text-[#FFF8EA]'
                      : active ? 'text-text-primary font-semibold' : 'text-text-secondary hover:text-text-primary'),
                  )}
                >
                  {t(`nav.${link.key}`)}
                  {active && !asButton && (
                    <m.div
                      className="absolute bottom-2 left-0 right-0 h-px bg-current"
                      layoutId="navbar-indicator"
                      transition={INDICATOR_TRANSITION}
                    />
                  )}
                </Link>
              )
            })}
            <LanguageLinks />
            <button
              onClick={toggleTheme}
              className={cn(
                'flex min-h-11 min-w-11 items-center justify-center rounded-full transition-colors cursor-pointer',
                isPrivateWalkthroughRoute
                  ? isPocLight
                    ? 'text-[#6B6258] hover:text-[#252017] hover:bg-[#D8CAB5]/35'
                    : 'text-[#D9D0C4] hover:text-[#FFF8EA] hover:bg-[#EEE1C6]/10'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary',
              )}
              aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
            >
              {/* Both icons ship in the HTML; the .dark/.light class on <html> shows the right
                  one before hydration, so a dark-theme visitor never sees the light icon. */}
              <Sun size={18} className="theme-icon-dark" aria-hidden="true" />
              <Moon size={18} className="theme-icon-light" aria-hidden="true" />
            </button>
          </div>

          <button
            className={cn(
              'md:hidden p-3 rounded-lg transition-colors cursor-pointer',
              isPrivateWalkthroughRoute
                ? isPocLight
                  ? 'text-[#252017] hover:bg-[#D8CAB5]/35 active:bg-[#D8CAB5]/35'
                  : 'text-[#FFF8EA] hover:bg-[#EEE1C6]/10 active:bg-[#EEE1C6]/10'
                : 'text-text-primary hover:bg-bg-tertiary active:bg-bg-tertiary',
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <m.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              initial={MOBILE_BACKDROP_INITIAL}
              animate={MOBILE_BACKDROP_ANIMATE}
              exit={MOBILE_BACKDROP_EXIT}
              transition={BACKDROP_TRANSITION}
              onClick={closeMobile}
            />

            {/* Slide-in Drawer */}
            <m.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t('nav.menuLabel')}
              className={cn(
                'fixed top-0 right-0 bottom-0 z-50 w-[280px] border-l shadow-2xl md:hidden',
                isPrivateWalkthroughRoute
                  ? isPocLight ? 'bg-[#F7F1E8] border-[#D8CAB5]' : 'bg-[#11130F] border-[#EEE1C6]/12'
                  : 'bg-bg-secondary border-border',
              )}
              initial={MOBILE_DRAWER_INITIAL}
              animate={MOBILE_DRAWER_ANIMATE}
              exit={MOBILE_DRAWER_EXIT}
              transition={MOBILE_DRAWER_TRANSITION}
            >
                <div className="flex flex-col h-full">
                  {/* Header */}
                <div
                  className={cn(
                    'flex items-center justify-between px-6 py-4 border-b',
                    isPrivateWalkthroughRoute ? isPocLight ? 'border-[#D8CAB5]' : 'border-[#EEE1C6]/12' : 'border-border',
                  )}
                >
                  <Link
                    to={localize('/')}
                    onClick={closeMobile}
                    className={cn(
                      'inline-flex min-h-11 items-center transition-opacity hover:opacity-75 no-underline',
                      isPrivateWalkthroughRoute
                        ? isPocLight ? 'text-[#252017]' : 'text-[#FFF8EA]'
                        : 'text-text-primary',
                    )}
                  >
                    <Logo className="h-5" accent={logoAccent} />
                  </Link>
                  <button
                    onClick={closeMobile}
                    className={cn(
                      'flex min-h-11 min-w-11 items-center justify-center rounded-lg transition-colors',
                      isPrivateWalkthroughRoute
                        ? isPocLight ? 'text-[#6B6258] hover:text-[#252017]' : 'text-[#D9D0C4] hover:text-[#FFF8EA]'
                        : 'text-text-secondary hover:text-text-primary',
                    )}
                    aria-label={t('nav.closeMenu')}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 px-6 py-6 overflow-y-auto">
                  <div className="flex flex-col gap-1">
                    {LINKS.map((link, i) => (
                      <m.div
                        key={link.key}
                        initial={MOBILE_LINK_INITIAL}
                        animate={MOBILE_LINK_ANIMATE}
                        exit={MOBILE_LINK_EXIT}
                        transition={MOBILE_LINK_TRANSITIONS[i]}
                      >
                        <Link
                          to={localize(link.path)}
                          onClick={closeMobile}
                          aria-current={isActive(link) ? 'page' : undefined}
                          className={cn(
                            'flex min-h-11 items-center px-4 py-3 rounded-lg font-[family-name:var(--font-display)] font-medium no-underline transition-[background-color,color] duration-200 text-base',
                            isPrivateWalkthroughRoute
                              ? isPocLight
                                ? isActive(link)
                                  ? 'bg-[#D7B56D]/18 text-[#7A5B22]'
                                  : 'text-[#252017] hover:bg-[#D8CAB5]/35 hover:text-[#7A5B22]'
                                : isActive(link)
                                  ? 'bg-[#D7B56D]/12 text-[#E9C56F]'
                                  : 'text-[#FFF8EA] hover:bg-[#EEE1C6]/10 hover:text-[#E9C56F]'
                              : isActive(link)
                                ? 'bg-accent-gold/10 text-accent-gold'
                                : 'text-text-primary hover:bg-bg-tertiary hover:text-accent-gold',
                          )}
                        >
                          {t(`nav.${link.key}`)}
                        </Link>
                      </m.div>
                    ))}
                  </div>
                </nav>

                {/* Footer with Theme Toggle */}
                <div
                  className={cn(
                    'flex flex-col gap-3 px-6 py-4 border-t',
                    isPrivateWalkthroughRoute ? isPocLight ? 'border-[#D8CAB5]' : 'border-[#EEE1C6]/12' : 'border-border',
                  )}
                >
                  <LanguageLinks variant="stack" />
                  <button
                    onClick={toggleTheme}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors',
                      isPrivateWalkthroughRoute
                        ? isPocLight
                          ? 'bg-[#FFF8EA] hover:bg-[#EFE4D0] text-[#252017] border border-[#D8CAB5]'
                          : 'bg-[#1A1D17] hover:bg-[#252017] text-[#FFF8EA]'
                        : 'bg-bg-tertiary hover:bg-bg-primary text-text-primary',
                    )}
                    aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
                  >
                    <span className="text-sm font-medium">
                      {theme === 'dark' ? t('theme.light') : t('theme.dark')}
                    </span>
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
