import { prefetch } from 'astro:prefetch'
import { captureAttribution } from './attribution'
import { initMotion, markEnergy } from './motion'
// Everything the site does in the browser. No framework: a few small behaviours, each
// started only if its element is on the page. All motion respects "reduce motion".

const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
const one = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => from.querySelector<E>(sel)
const all = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => [...from.querySelectorAll<E>(sel)]

// ---------- Light and dark ----------
function initTheme() {
  const button = one<HTMLButtonElement>('[data-theme-toggle]')
  if (!button) return
  const label = () => {
    const dark = root.dataset.theme === 'dark'
    button.setAttribute('aria-label', (dark ? button.dataset.labelLight : button.dataset.labelDark) ?? '')
    button.setAttribute('aria-pressed', String(dark))
  }
  label()
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      root.dataset.theme = next
      try {
        localStorage.setItem('likwiid-theme', next)
      } catch {}
      label()
    }
    window.umami?.track('theme-toggle', { to: next })
    if (reduced || !document.startViewTransition) return apply()
    // The new colours spread out in a circle from the button. Quick, because the page cannot
    // be clicked until it is over.
    const r = button.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.classList.add('theme-vt')
    const vt = document.startViewTransition(apply)
    vt.ready
      .then(() =>
        root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 250, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {})
    vt.finished.finally(() => root.classList.remove('theme-vt'))
  })
}

// ---------- Menu ----------
function initNav() {
  const nav = one('[data-nav]')
  if (!nav) return
  const toggle = one<HTMLButtonElement>('[data-menu-toggle]', nav)
  const sheet = one('[data-menu-sheet]')

  // Hides on the way down, returns on the way up.
  let last = scrollY
  addEventListener(
    'scroll',
    () => {
      const y = scrollY
      if (Math.abs(y - last) < 6) return
      nav.classList.toggle('is-hidden', y > last && y > 320 && !sheet?.classList.contains('is-open') && !nav.contains(document.activeElement))
      last = y
    },
    { passive: true },
  )
  // A keyboard that reaches the bar while it is tucked away brings it back.
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'))

  // The pill that follows the pointer along the links.
  const links = one('[data-nav-links]', nav)
  const pill = one('[data-nav-pill]', nav)
  if (links && pill && fine) {
    const move = (a: HTMLElement) => {
      pill.style.left = a.offsetLeft + 'px'
      pill.style.width = a.offsetWidth + 'px'
      pill.style.opacity = '1'
    }
    for (const a of all('a', links)) {
      a.addEventListener('pointerenter', () => move(a))
      a.addEventListener('focus', () => move(a))
    }
    links.addEventListener('pointerleave', () => (pill.style.opacity = '0'))
  }

  // Full-screen menu on phones.
  const setOpen = (open: boolean) => {
    if (!toggle || !sheet) return
    const was = sheet.classList.contains('is-open')
    // Focus goes back to the button before the sheet is put out of reach.
    if (was && !open && sheet.contains(document.activeElement)) toggle.focus()
    sheet.classList.toggle('is-open', open)
    sheet.toggleAttribute('inert', !open)
    // While the sheet covers the page, the page behind it is out of reach of the keyboard.
    for (const el of all('main, body > footer')) el.toggleAttribute('inert', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '')
    root.style.overflow = open ? 'hidden' : ''
  }
  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'))
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false)
  })
  // Tab runs round the bar and the open sheet, and does not leave them.
  addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !sheet?.classList.contains('is-open')) return
    const stops = [...all<HTMLElement>('a[href], button:not([disabled]), summary', nav), ...all<HTMLElement>('a[href], button', sheet)].filter(
      (el) => el.offsetParent !== null,
    )
    const first = stops[0]
    const lastStop = stops[stops.length - 1]
    if (!first || !lastStop) return
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      lastStop.focus()
    } else if (!e.shiftKey && document.activeElement === lastStop) {
      e.preventDefault()
      first.focus()
    }
  })
  matchMedia('(min-width: 64rem)').addEventListener('change', () => setOpen(false))

  // Language list: closes on a click elsewhere, and remembers the choice.
  const lang = one<HTMLDetailsElement>('[data-lang]', nav)
  if (lang) {
    document.addEventListener('click', (e) => {
      if (lang.open && !lang.contains(e.target as Node)) lang.open = false
    })
    lang.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !lang.open) return
      lang.open = false
      one<HTMLElement>('summary', lang)?.focus()
    })
    lang.addEventListener('focusout', (e) => {
      if (lang.open && !lang.contains(e.relatedTarget as Node | null)) lang.open = false
    })
    for (const a of all('[data-set-lang]', lang)) {
      a.addEventListener('click', () => {
        try {
          localStorage.setItem('likwiid-lang', a.dataset.setLang ?? '')
        } catch {}
      })
    }
  }
}

// ---------- Things appear as they are reached ----------
function initReveal() {
  const items = all('[data-rv], .lines:not(.now)')
  if (!items.length) return
  if (reduced || !('IntersectionObserver' in window)) {
    root.classList.add('rv-all')
    return
  }
  const waiting = new Set(items)
  const show = (el: Element) => {
    el.classList.add('in')
    io.unobserve(el)
    waiting.delete(el as HTMLElement)
    // Once the entrance has played, the element is handed back to its own styles, so a card's
    // hover lift and its own transitions work again.
    if (el.hasAttribute('data-rv')) {
      const i = Number((el as HTMLElement).style.getPropertyValue('--i')) || 0
      setTimeout(() => el.removeAttribute('data-rv'), 1250 + i * 95)
    }
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) show(e.target)
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  for (const el of items) io.observe(el)
  // What already peeks into the first screen shows now, however little of it is in view.
  for (const el of items) if (el.getBoundingClientRect().top < innerHeight) show(el)

  // A jump (a link to a place on the page, the End key, a hard flick) can carry blocks past the
  // screen between two looks of the observer. Once the page rests, show what is now above it.
  let rest = 0
  const sweep = () => {
    for (const el of waiting) if (el.getBoundingClientRect().bottom < 0) show(el)
    if (!waiting.size) removeEventListener('scroll', onScroll)
  }
  const onScroll = () => {
    clearTimeout(rest)
    rest = window.setTimeout(sweep, 160)
  }
  addEventListener('scroll', onScroll, { passive: true })
  sweep()
}

// ---------- The logo's two letters i, bending like water ----------
function initMarks() {
  if (reduced) return
  for (const svg of all<SVGSVGElement>('[data-mark]')) {
    const stems = all<SVGPathElement>('path', svg)
    const dots = all<SVGCircleElement>('circle', svg)
    if (stems.length !== 2 || dots.length !== 2) continue
    const TOP = 25.63
    const BOTTOM = 56.18
    const xs = [24.26, 47.14]
    let pull = 0 // where the pointer is, left to right, -1 to 1
    let lift = 0
    let target = 0
    let targetLift = 0
    let visible = false
    let frame = 0

    const draw = (ms: number) => {
      frame = 0
      if (!visible) return
      const time = ms / 1000
      // 1 while the visitor is moving, easing to 0 once the pointer has been still for a while.
      // At 0 the stems and dots sit exactly as in the logo, and no further frame is asked for.
      const live = energy.step(ms)
      pull += (target - pull) * 0.06
      lift += (targetLift - lift) * 0.06
      stems.forEach((stem, i) => {
        const x = xs[i]
        const phase = time * 1.15 + i * 0.9
        // The foot sways; the stem keeps its S shape between a fixed top and the moving foot.
        const foot = x - 9.36 + (Math.sin(phase) * 2.6 + pull * 5) * live
        const c1 = x + (Math.sin(phase + 1.1) * 1.4 + pull * 1.5) * live
        const c2 = foot + Math.sin(phase + 2.2) * 1.8 * live
        stem.setAttribute('d', 'M' + x + ' ' + TOP + 'C' + c1.toFixed(2) + ' 36 ' + c2.toFixed(2) + ' 46 ' + foot.toFixed(2) + ' ' + BOTTOM)
        const bob = (Math.sin(time * 1.6 + i * 1.3) * 1.5 - lift * 3) * live
        dots[i].setAttribute('cy', (9.25 + bob).toFixed(2))
      })
      if (live) frame = requestAnimationFrame(draw)
    }
    const start = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw)
    }
    const energy = markEnergy(start)
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) energy.stir()
    }).observe(svg)
    if (fine) {
      addEventListener(
        'pointermove',
        (e) => {
          const r = svg.getBoundingClientRect()
          target = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)))
          targetLift = Math.max(-1, Math.min(1, (r.top + r.height / 2 - e.clientY) / (innerHeight / 2)))
        },
        { passive: true },
      )
    }
  }
}

// ---------- A soft light that follows the pointer over cards ----------
function initGlow() {
  if (!fine) return
  for (const el of all('[data-glow]')) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', e.clientX - r.left + 'px')
      el.style.setProperty('--my', e.clientY - r.top + 'px')
    })
  }
}

// ---------- The work row: drag it sideways with the mouse, or use the arrows ----------
function initRails() {
  for (const rail of all('[data-rail]')) {
    let down = false
    let moved = false
    let startX = 0
    let startLeft = 0
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true
      moved = false
      startX = e.clientX
      startLeft = rail.scrollLeft
    })
    addEventListener('pointermove', (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      moved = true
      rail.classList.add('is-drag')
      rail.scrollLeft = startLeft - dx
    })
    addEventListener('pointerup', () => {
      down = false
      // Let the click that ends a drag pass before links work again.
      setTimeout(() => rail.classList.remove('is-drag'), 0)
    })
    rail.addEventListener(
      'click',
      (e) => {
        if (moved) e.preventDefault()
      },
      true,
    )
    rail.addEventListener('dragstart', (e) => e.preventDefault())

    const id = rail.id
    if (!id) continue
    const step = (dir: number) =>
      rail.scrollBy({ left: dir * Math.max(280, rail.clientWidth * 0.7), behavior: reduced ? 'auto' : 'smooth' })
    const btns = all<HTMLButtonElement>('[data-rail-btn="' + id + '"]')
    for (const btn of btns) btn.addEventListener('click', () => step(Number(btn.dataset.dir)))
    // When every picture already fits, the arrows have nothing to do.
    const fit = () => {
      const fits = rail.scrollWidth <= rail.clientWidth + 2
      for (const btn of btns) btn.hidden = fits
      rail.style.cursor = fits ? 'auto' : ''
    }
    fit()
    addEventListener('resize', fit, { passive: true })
    addEventListener('load', fit)
  }
}

// ---------- Demo links open in the colours the visitor is reading in ----------
function initDemoLinks() {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-demo]')
    if (!a) return
    const theme = root.dataset.theme === 'dark' ? 'dark' : 'light'
    const base = a.href.replace(/&theme=(light|dark)/, '')
    a.href = base + '&theme=' + theme
  })
  // The demos live on their own addresses: connect as soon as a pointer or finger reaches the link.
  const warmed = new Set<string>()
  const warm = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-demo]')
    if (!a || warmed.has(a.origin)) return
    warmed.add(a.origin)
    const link = document.createElement('link')
    link.rel = 'preconnect'
    link.href = a.origin
    document.head.append(link)
  }
  document.addEventListener('pointerover', warm, { passive: true })
  document.addEventListener('touchstart', warm, { passive: true })
}

// ---------- Clicks are counted without holding them up ----------
// The count leaves on its own (it outlives the page), so a link opens the moment it is pressed.
function initTracking() {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-track]')
    if (!el || e.defaultPrevented) return
    try {
      window.umami?.track(el.dataset.track ?? '', JSON.parse(el.dataset.trackWith ?? '{}'))
    } catch {}
  })
}

// ---------- The next page is fetched before it is asked for ----------
// A mouse gives notice by hovering, which Astro already uses. A finger gives none, so on a touch
// screen the main buttons and cards fetch their page as they come into view, and any other link
// as the finger lands. Astro skips it all on a slow connection or when data saving is on.
function initEarlyFetch() {
  const ours = (a: HTMLAnchorElement) => a.origin === location.origin && a.pathname !== location.pathname
  document.addEventListener(
    'touchstart',
    (e) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
      if (a && ours(a)) prefetch(a.href, { ignoreSlowConnection: true })
    },
    { passive: true },
  )
  if (fine || !('IntersectionObserver' in window)) return
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      prefetch((e.target as HTMLAnchorElement).href)
    }
  })
  const start = () => {
    for (const a of all<HTMLAnchorElement>('main a:is(.btn, .feat, .wcard, .card)[href]')) if (ours(a)) io.observe(a)
  }
  if (document.readyState === 'complete') start()
  else addEventListener('load', start, { once: true })
}

// Screen recordings play while they are on screen and rest when they are not. A reader who
// asked for less motion gets the still picture and the player's own controls instead.
function initVideos() {
  const videos = all<HTMLVideoElement>('video[data-autoplay]')
  if (!videos.length) return
  if (reduced || !('IntersectionObserver' in window)) {
    for (const video of videos) video.controls = true
    return
  }
  // The visitor can stop a recording; one they stopped stays stopped.
  const stopped = new WeakSet<HTMLVideoElement>()
  const start = (video: HTMLVideoElement) =>
    void video.play().catch((error: unknown) => {
      // A quick scroll past pauses the recording before it starts: that is not a refusal to play.
      if ((error as DOMException)?.name !== 'AbortError') video.controls = true
    })
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (!entry.isIntersecting) video.pause()
        else if (!stopped.has(video)) start(video)
      }
    },
    { threshold: 0.35 },
  )
  for (const video of videos) {
    const frame = video.parentElement
    if (frame && video.dataset.labelPause) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'video-toggle'
      const sync = () => {
        btn.dataset.state = video.paused ? 'paused' : 'playing'
        btn.setAttribute('aria-label', (video.paused ? video.dataset.labelPlay : video.dataset.labelPause) ?? '')
      }
      btn.addEventListener('click', () => {
        if (video.paused) {
          stopped.delete(video)
          start(video)
        } else {
          stopped.add(video)
          video.pause()
        }
      })
      video.addEventListener('play', sync)
      video.addEventListener('pause', sync)
      sync()
      frame.classList.add('has-video')
      frame.append(btn)
    }
    io.observe(video)
  }
}

initTheme()
initNav()
initReveal()
initMarks()
initGlow()
initRails()
initDemoLinks()
initTracking()
initEarlyFetch()
initMotion()
initVideos()
captureAttribution()
root.classList.add('ready')

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number | boolean>) => void }
  }
}
export {}
