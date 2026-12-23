// The Likwiid Home page only: the screen switcher, pictures that open larger, the phone
// recording, and the power drawing resting while it is out of view. No library.
import { initExtras } from './lhome-extras'
import { initZoom } from './lhome-zoom'

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const one = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => from.querySelector<E>(sel)
const all = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => [...from.querySelectorAll<E>(sel)]
const seen = 'IntersectionObserver' in window

// ---------- The screen switcher ----------
// The pictures sit in a row that scrolls sideways inside the frame. The buttons scroll it; the
// row itself says which picture is shown, so a swipe and a button always agree.
function initSwitcher(box: HTMLElement) {
  const track = one('[data-sw-track]', box)
  const slides = all('[data-sw-slide]', box)
  const tabs = all<HTMLButtonElement>('[data-sw-tab]', box)
  const caps = all('[data-sw-cap]', box)
  const strip = one('[data-sw-tabs]', box)
  const prev = one<HTMLButtonElement>('[data-sw-prev]', box)
  const next = one<HTMLButtonElement>('[data-sw-next]', box)
  const count = one('[data-sw-count]', box)
  const live = one('[data-sw-live]', box)
  if (!track || !slides.length) return
  let current = 0
  // While a button's own scroll runs, the pictures passing by do not change the buttons.
  let held = 0

  // An arrow at the end of the row is marked as unavailable but stays where the keyboard left
  // it: a button that turns itself off while focused would drop the focus on the page.
  const mark = (arrow: HTMLButtonElement | null, off: boolean) =>
    off ? arrow?.setAttribute('aria-disabled', 'true') : arrow?.removeAttribute('aria-disabled')
  const show = (i: number, tell = false) => {
    current = i
    tabs.forEach((tab, n) => (n === i ? tab.setAttribute('aria-current', 'true') : tab.removeAttribute('aria-current')))
    caps.forEach((cap, n) => cap.classList.toggle('is-on', n === i))
    // Only the picture shown can be reached; the keyboard uses the button under the frame.
    slides.forEach((slide, n) => {
      slide.toggleAttribute('inert', n !== i)
      one('button', slide)?.setAttribute('tabindex', '-1')
    })
    if (count) count.textContent = i + 1 + ' / ' + slides.length
    mark(prev, i === 0)
    mark(next, i === slides.length - 1)
    // Screen readers hear which picture is shown: "3 of 7, Circuits".
    if (tell && live) {
      const name = tabs[i]?.textContent?.trim() ?? ''
      const say = live.dataset.say ?? '{n} / {total}, {name}'
      live.textContent = say.replace('{n}', String(i + 1)).replace('{total}', String(slides.length)).replace('{name}', name)
    }
    // Keep the pressed button in sight when the strip of buttons scrolls on a phone.
    const tab = tabs[i]
    if (strip && tab && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: reduced ? 'instant' : 'smooth' })
    }
  }
  const go = (i: number) => {
    const slide = slides[Math.max(0, Math.min(slides.length - 1, i))]
    if (!slide) return
    clearTimeout(held)
    held = window.setTimeout(() => (held = 0), 1200)
    const to = slides.indexOf(slide)
    if (to !== current) show(to, true)
    track.scrollTo({ left: slide.offsetLeft, behavior: reduced ? 'instant' : 'smooth' })
  }
  tabs.forEach((tab, n) => tab.addEventListener('click', () => go(n)))
  prev?.addEventListener('click', () => go(current - 1))
  next?.addEventListener('click', () => go(current + 1))
  track.addEventListener('scrollend', () => {
    clearTimeout(held)
    held = 0
  })

  if (seen) {
    const io = new IntersectionObserver(
      (entries) => {
        if (held) return
        for (const entry of entries) {
          const at = slides.indexOf(entry.target as HTMLElement)
          if (entry.isIntersecting && at !== current) show(at, true)
        }
      },
      { root: track, threshold: 0.6 },
    )
    for (const slide of slides) io.observe(slide)
    // The pictures waiting to the side are fetched as the switcher comes near, not on a press.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        near.disconnect()
        for (const img of all<HTMLImageElement>('img', track)) img.loading = 'eager'
      },
      { rootMargin: '600px 0px' },
    )
    near.observe(box)
  }
  show(0)
  shown.set(box, () => slides[current] ?? null)
}

// For each switcher on the page, the picture it shows now.
const shown = new WeakMap<Element, () => HTMLElement | null>()
all('[data-sw]').forEach(initSwitcher)
initZoom((from) => {
  const box = from.closest('[data-sw]')
  return (box && shown.get(box)?.()) ?? null
})
initExtras()
