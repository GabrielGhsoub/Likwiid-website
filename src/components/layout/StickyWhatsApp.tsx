import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { useWhatsAppHref } from '../../hooks/useWhatsAppHref'
import { umamiAttrs } from '../../utils/analytics'

// Anything that already offers a way to write: while one of these is on screen the floating
// button would only double it or sit on top of it.
const CONTACT_ZONES = 'a[href*="wa.me"]:not([data-sticky-whatsapp]), form, footer'
const TYPING = 'input, textarea, select'

function shouldShow(): boolean {
  // Not on the first screen: the hero has its own buttons, and on a 360 px phone this one
  // would cover them.
  if (window.scrollY < window.innerHeight * 0.6) return false
  const active = document.activeElement
  if (active instanceof HTMLElement && active.matches(TYPING)) return false
  for (const el of document.querySelectorAll(CONTACT_ZONES)) {
    const rect = el.getBoundingClientRect()
    if (rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0) return false
  }
  return true
}

// Phones only: one floating WhatsApp button, so the fastest way to reach Gabriel is one tap
// away in the middle of a long page. It steps aside on the first screen, next to any other
// contact control, and while the visitor types. Hidden on the client walkthrough, which has
// its own layout.
export function StickyWhatsApp() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const href = useWhatsAppHref()
  const [visible, setVisible] = useState(false)
  const walkthrough = pathname.startsWith('/beit-toureef')

  useEffect(() => {
    if (walkthrough) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setVisible(shouldShow()))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('focusin', update)
    document.addEventListener('focusout', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('focusin', update)
      document.removeEventListener('focusout', update)
    }
  }, [walkthrough, pathname])

  if (walkthrough) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-sticky-whatsapp
      className={`fixed bottom-4 right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-accent-gold bg-accent-gold px-4 py-3 text-sm font-medium text-text-inverse no-underline shadow-lg transition-[opacity,visibility] duration-200 md:hidden ${visible ? 'visible opacity-100' : 'invisible opacity-0'}`}
      {...umamiAttrs('cta-whatsapp', { location: 'sticky' })}
    >
      <WhatsAppIcon size={18} />
      {t('sticky.whatsapp')}
    </a>
  )
}
