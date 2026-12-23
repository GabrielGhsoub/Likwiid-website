// The Likwiid Home page: a wall picture opens larger in the page's one dialog. Any button with
// data-zoom (the address of the full picture) opens it; the picture inside the button gives
// the words for screen readers. Escape, the close button or a press outside closes it, and the
// browser hands the keyboard back to the button that opened it. While it is open the page
// behind stays where it was.

/** `shown` gives, for a button under a screen switcher, the picture that switcher shows now. */
export function initZoom(shown: (from: HTMLElement) => HTMLElement | null) {
  const dialog = document.querySelector<HTMLDialogElement>('[data-zoom-dialog]')
  const box = dialog?.querySelector<HTMLElement>('[data-zoom-box]')
  if (!dialog || !box || typeof dialog.showModal !== 'function') return
  const root = document.documentElement
  let opener: HTMLElement | null = null
  let top = 0

  const open = (button: HTMLElement, from: HTMLElement) => {
    const src = button.dataset.zoom
    if (!src) return
    const small = button.querySelector('img')
    const img = new Image(1600, 938)
    img.alt = small?.alt ?? ''
    img.decoding = 'async'
    img.src = src
    box.replaceChildren(img)
    opener = from
    top = window.scrollY
    // Where the page's scrollbar takes room of its own, that room is kept while the page is
    // held, so the lock changes no widths in either case.
    root.classList.toggle('lh-locked-bar', window.innerWidth > root.clientWidth)
    root.classList.add('lh-locked')
    dialog.showModal()
    box.scrollTo({ left: 0, top: 0 })
  }

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null
    const button = target?.closest<HTMLElement>('[data-zoom]')
    if (button) return open(button, button)
    const under = target?.closest<HTMLElement>('[data-zoom-current]')
    const slide = under && shown(under)
    const inner = slide?.querySelector<HTMLElement>('[data-zoom]')
    if (under && inner) open(inner, under)
  })
  // A press on the dark surround lands on the dialog itself, not on what is inside it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.querySelector('[data-zoom-close]')?.addEventListener('click', () => dialog.close())
  // A finger dragged over the surround or the close bar must not move the page either.
  dialog.addEventListener(
    'touchmove',
    (event) => {
      if (!box.contains(event.target as Node)) event.preventDefault()
    },
    { passive: false },
  )
  dialog.addEventListener('close', () => {
    root.classList.remove('lh-locked', 'lh-locked-bar')
    if (window.scrollY !== top) window.scrollTo({ top, behavior: 'instant' })
    box.replaceChildren()
    opener?.focus({ preventScroll: true })
    opener = null
  })
}
