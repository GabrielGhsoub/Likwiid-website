// The Likwiid Home page: the phone recording, the power drawing that rests while it is out of
// view, and the dots under the rows that are swiped on a phone.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const all = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => [...from.querySelectorAll<E>(sel)]

// The recording plays while it is on screen and rests when it is not. Its button sits under
// the phone. A recording the visitor stopped stays stopped; with reduced motion it only ever
// starts from the button.
function initTour(box: HTMLElement) {
  const video = box.querySelector('video')
  const button = box.querySelector<HTMLButtonElement>('[data-tour-btn]')
  const label = box.querySelector('[data-tour-label]')
  if (!video || !button) return
  let stopped = reduced
  const start = () => void video.play().catch(() => {})
  const sync = () => {
    button.dataset.state = video.paused ? 'paused' : 'playing'
    if (label) label.textContent = (video.paused ? button.dataset.labelPlay : button.dataset.labelPause) ?? ''
  }
  button.addEventListener('click', () => {
    stopped = !video.paused
    if (video.paused) start()
    else video.pause()
  })
  video.addEventListener('playing', () => video.classList.add('is-live'), { once: true })
  video.addEventListener('play', sync)
  video.addEventListener('pause', sync)
  sync()
  if (!('IntersectionObserver' in window)) return
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (!stopped) start()
    },
    { threshold: 0.5 },
  ).observe(video)
}

// The moving lines of the power drawing cost work on every frame: they run only in view.
function initFlow(flow: HTMLElement) {
  if (!('IntersectionObserver' in window)) return
  flow.classList.add('is-off')
  new IntersectionObserver(([entry]) => flow.classList.toggle('is-off', !entry.isIntersecting)).observe(flow)
}

// One dot per card under a row that scrolls sideways on a phone; the card in view is filled.
function initDots(row: HTMLElement) {
  const cards = [...row.children] as HTMLElement[]
  if (cards.length < 2 || !('IntersectionObserver' in window)) return
  const dots = document.createElement('div')
  dots.className = 'lh-dots'
  dots.setAttribute('aria-hidden', 'true')
  const marks = cards.map(() => dots.appendChild(document.createElement('i')))
  marks[0].className = 'is-on'
  row.after(dots)
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const at = cards.indexOf(entry.target as HTMLElement)
        marks.forEach((mark, n) => mark.classList.toggle('is-on', n === at))
      }
    },
    { root: row, threshold: 0.75 },
  )
  for (const card of cards) io.observe(card)
}

export function initExtras() {
  all('[data-tour]').forEach(initTour)
  all('.lh .flow').forEach(initFlow)
  all('.lh [data-dots]').forEach(initDots)
}
