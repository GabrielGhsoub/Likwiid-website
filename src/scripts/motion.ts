// The moving parts of the motion kit (styles/motion.css lists the hooks). One function, called
// once from site.ts. Everything here shares one frame loop, which stops when nothing is moving,
// and one observer that says what is on screen. With reduced motion nothing starts at all.

type Tick = (ms: number) => boolean
type Seen = (on: boolean, share: number) => boolean | void
type Styled = HTMLElement | SVGElement

let started = false

// ---------- The big mark rests when the visitor does ----------
// How awake the mark is, from 0 (still, exactly as in the logo) to 1. A movement of the pointer,
// a touch, or the mark coming into view stirs it; four seconds later it eases back to 0, and the
// loop that reads it can stop asking for frames. `wake` is called on every stir, to start that
// loop again. Both of the mark's loops (the stems in site.ts, the dots here) read one of these.
const REST_AFTER = 4000
export function markEnergy(wake: () => void) {
  let level = 0
  let stirred = -REST_AFTER
  let before = 0
  const stir = () => {
    stirred = performance.now()
    wake()
  }
  addEventListener('pointermove', stir, { passive: true })
  addEventListener('pointerdown', stir, { passive: true })
  return {
    stir,
    /** Once a frame, with the frame's time. Returns the level; at 0 the loop may stop. */
    step(ms: number) {
      // A long gap (a hidden tab, a busy machine) counts as a quarter second at most.
      const dt = before ? Math.min(Math.max(ms - before, 1), 250) : 16
      before = ms
      if (ms - stirred < REST_AFTER) {
        level = 1 - (1 - level) * Math.exp(-dt / 220)
      } else {
        level *= Math.exp(-dt / 170)
        // Too small to see: call it rest, and start the clock afresh at the next stir.
        if (level < 0.004) level = before = 0
      }
      return level
    },
  }
}

export function initMotion() {
  if (started || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  started = true

  const root = document.documentElement
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
  const rtl = document.dir === 'rtl'
  const all = <E extends Element = HTMLElement>(sel: string, from: ParentNode = document) => [...from.querySelectorAll<E>(sel)]
  const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n))

  // ---------- One frame loop ----------
  // A tick returns true to be called again on the next frame. The loop sleeps when none do.
  const ticks = new Set<Tick>()
  let frame = 0
  const step = (ms: number) => {
    frame = 0
    for (const tick of ticks) if (!tick(ms)) ticks.delete(tick)
    // A tick may have asked for the next frame itself; never ask twice.
    if (ticks.size && !frame) frame = requestAnimationFrame(step)
  }
  const run = (tick: Tick) => {
    ticks.add(tick)
    frame ||= requestAnimationFrame(step)
  }

  // ---------- One observer ----------
  // It reports at the first pixel and again once most of the element shows. A callback
  // returns true when it has seen enough. Without an observer everything counts as on screen.
  const watching = new WeakMap<Element, Seen>()
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) if (watching.get(e.target)?.(e.isIntersecting, e.intersectionRatio)) io?.unobserve(e.target)
          },
          { threshold: [0, 0.6] },
        )
      : null
  const watch = (el: Element, seen: Seen) => {
    if (!io) return void seen(true, 1)
    watching.set(el, seen)
    io.observe(el)
  }

  // ---------- Grids whose items appear one after another ----------
  // Each child gets its place in the row as --i, which the reveal delays already read. A number
  // in the attribute starts over after that many (the columns of the grid). A child that
  // already carries --i keeps it. This runs after the first paint, so items animated by .rise
  // on the first screen should keep a hand-written --i.
  for (const group of all('[data-stagger]')) {
    const wrap = Number(group.dataset.stagger) || Infinity
    ;([...group.children] as Styled[]).forEach((child, i) => {
      if (!child.style.getPropertyValue('--i')) child.style.setProperty('--i', String(i % wrap))
    })
  }

  // ---------- The wordmark's dots ----------
  // The drop on load is plain CSS. The class is-live marks its end, so that taking a ripple
  // away does not hand the animation back to the drop. Then: a ripple when the pointer or the
  // keyboard reaches the logo, and a softer one every 8 to 12 seconds.
  for (const logo of all<SVGSVGElement>('[data-logo]')) {
    const dots = all<SVGElement>('.logo-dot', logo)
    if (!dots.length) continue
    const last = dots[rtl ? 0 : dots.length - 1] // the dot whose turn ends last
    const settle = () => {
      logo.classList.add('is-live')
      logo.classList.remove('is-rippling')
    }
    last.addEventListener('animationend', settle)
    // Nothing running on it: the drop is already over, or was never going to run.
    if (!last.getAnimations?.().length) settle()
    const ripple = (soft: boolean) => {
      if (!logo.classList.contains('is-live') || logo.classList.contains('is-rippling')) return
      logo.classList.toggle('is-soft', soft)
      logo.classList.add('is-rippling')
    }
    const host = logo.closest('a, button') ?? logo
    host.addEventListener('pointerenter', () => ripple(false))
    host.addEventListener('focus', () => ripple(false))
    const idle = () =>
      setTimeout(
        () => {
          if (!document.hidden) ripple(true)
          idle()
        },
        8000 + Math.random() * 4000,
      )
    idle()
  }

  // ---------- The big mark's dots ----------
  // site.ts bends the stems and moves each dot up and down (its cy). This adds what is across:
  // a slow sideways float, a lean toward the pointer on a soft spring so the dots trail the
  // stems like drops, and a slight stretch in step with the up and down. It writes only the
  // transform, which site.ts and the entrance animation leave alone.
  for (const svg of all<SVGSVGElement>('[data-mark]')) {
    const dots = all<SVGElement>('[data-mark-dot]', svg)
    if (!dots.length) continue
    let on = false
    let lean = 0
    let speed = 0
    let goal = 0
    const tick = (ms: number) => {
      if (!on) return false
      const time = ms / 1000
      // Fades the float, the lean and the stretch out together once the pointer has been still
      // (see markEnergy). At rest the inline style goes, and the loop sleeps.
      const live = energy.step(ms)
      speed = (speed + (goal - lean) * 0.02) * 0.88
      lean += speed
      dots.forEach((dot, i) => {
        const across = (Math.sin(time * 0.8 + i * 2.1) * 0.9 + lean * 2.6) * live
        // Same rhythm as the bob in site.ts: tallest while the dot is moving fastest.
        const tall = 1 + Math.cos(time * 1.6 + i * 1.3) * 0.035 * live
        dot.style.transform = live ? 'translate(' + across.toFixed(2) + 'px,0) scale(' + (2 - tall).toFixed(3) + ',' + tall.toFixed(3) + ')' : ''
      })
      return live > 0
    }
    const energy = markEnergy(() => {
      if (on) run(tick)
    })
    watch(svg, (visible) => {
      on = visible
      if (on) energy.stir()
    })
    if (fine) {
      addEventListener(
        'pointermove',
        (e) => {
          if (!on) return
          const r = svg.getBoundingClientRect()
          goal = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth / 2), -1, 1)
        },
        { passive: true },
      )
    }
  }

  // ---------- Tilt and magnet ----------
  // Both read where the pointer is over an element (-1 to 1 each way, 0 at the centre) and
  // chase it on a spring. Mouse only: a finger has no hover to follow.
  const follow = (el: HTMLElement, pull: number, keep: number, draw: (x: number, y: number, rest: boolean) => void) => {
    let x = 0
    let y = 0
    let vx = 0
    let vy = 0
    let gx = 0
    let gy = 0
    const tick = () => {
      vx = (vx + (gx - x) * pull) * keep
      vy = (vy + (gy - y) * pull) * keep
      x += vx
      y += vy
      const rest = !gx && !gy && Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) < 0.004
      draw(x, y, rest)
      return !rest
    }
    el.addEventListener(
      'pointermove',
      (e) => {
        const r = el.getBoundingClientRect()
        gx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
        gy = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
        run(tick)
      },
      { passive: true },
    )
    el.addEventListener('pointerleave', () => {
      gx = gy = 0
      run(tick)
    })
  }
  if (fine) {
    // data-tilt="5": the most it leans, in degrees. data-tilt-layer="2": how deep a child
    // sits; each step shifts it 6px further at the card's edge. At rest the inline styles are
    // removed, so a resting card is exactly as the stylesheet draws it.
    for (const card of all('[data-tilt]')) {
      const most = Number(card.dataset.tilt) || 4
      const ease = (v: number) => v * (1 - v ** 6)
      const layers = all('[data-tilt-layer]', card).map((el) => ({ el, reach: (Number(el.dataset.tiltLayer) || 1) * 6 }))
      follow(card, 0.07, 0.62, (x, y, rest) => {
        card.style.transform = rest ? '' : 'perspective(60rem) rotateX(' + (-ease(y) * most).toFixed(2) + 'deg) rotateY(' + (ease(x) * most).toFixed(2) + 'deg)'
        for (const { el, reach } of layers) {
          el.style.transform = rest ? '' : 'translate3d(' + (x * reach).toFixed(1) + 'px,' + (y * reach).toFixed(1) + 'px,0)'
        }
      })
    }
    // data-magnet="6": how many pixels it may travel. A looser spring, so it bounces back.
    for (const el of all('[data-magnet]')) {
      const reach = Number(el.dataset.magnet) || 6
      follow(el, 0.14, 0.7, (x, y, rest) => {
        el.style.transform = rest ? '' : 'translate(' + (x * reach).toFixed(2) + 'px,' + (y * reach).toFixed(2) + 'px)'
      })
    }
  }

  // ---------- Numbers that count up ----------
  // The page already holds the final text, and it is put back untouched at the end. On the
  // way up the number is written the way that text writes it: same decimals as the attribute,
  // same separators, same words around it (or data-count-prefix and data-count-suffix).
  for (const el of all('[data-count]')) {
    const text = el.textContent ?? ''
    const found = text.match(/\d(?:[\d.,'\s]*\d)?/)
    // An empty attribute means: count to the whole number the text shows.
    const written = el.dataset.count || (found ? found[0].replace(/\D/g, '') : '')
    const end = parseFloat(written)
    // No number to count to, or a text written in other digits: it stays as it is.
    if (!isFinite(end) || !found) continue
    const places = (written.split('.')[1] ?? '').length
    const shown = found[0]
    const at = found.index ?? 0
    const before = el.dataset.countPrefix ?? text.slice(0, at)
    const after = el.dataset.countSuffix ?? text.slice(at + shown.length)
    const mark = places ? shown.charAt(shown.length - places - 1) : ''
    const point = mark && !/\d/.test(mark) ? mark : '.'
    const gap = (places ? shown.slice(0, -places - 1) : shown).replace(/\d/g, '').charAt(0)
    const write = (n: number) => {
      const [whole, part] = n.toFixed(places).split('.')
      return before + whole.replace(/\B(?=(\d{3})+$)/g, gap) + (part ? point + part : '') + after
    }
    let from = 0
    const tick = (ms: number) => {
      from ||= ms
      const p = Math.min(1, (ms - from) / 1600)
      el.textContent = p < 1 ? write(end * (1 - (1 - p) ** 4)) : text
      if (p === 1) el.style.minWidth = ''
      return p < 1
    }
    watch(el, (_on, share) => {
      if (share < 0.6) return
      // Hold the final width while the shorter numbers run, so nothing beside it moves.
      el.style.minWidth = el.getBoundingClientRect().width + 'px'
      run(tick)
      return true
    })
  }

  // ---------- Endless strips ----------
  // The items are copied until one run of them is as wide as any window, then that run is
  // copied once more: the strip slides by exactly half its length and starts over unseen.
  // Copies are hidden from screen readers and from the Tab key.
  for (const box of all('.marquee')) {
    const track = box.querySelector<HTMLElement>('.marquee-track')
    const items = [...(track?.children ?? [])]
    const width = track?.scrollWidth
    if (!track || !items.length || !width) continue
    const runs = Math.min(8, Math.ceil(Math.max(box.clientWidth, screen.width) / width))
    for (let n = 1; n < runs * 2; n++) {
      for (const item of items) {
        const copy = item.cloneNode(true) as HTMLElement
        copy.setAttribute('aria-hidden', 'true')
        for (const stop of [copy, ...all('*', copy)]) if (stop.matches('a, button, input, [tabindex]')) stop.tabIndex = -1
        track.append(copy)
      }
    }
    // data-speed on the .marquee: pixels a second.
    track.style.animationDuration = (width * runs) / (Number(box.dataset.speed) || 50) + 's'
    box.classList.add('is-live')
    watch(box, (on) => void box.classList.toggle('is-off', !on))
  }

  // ---------- A word with a slow accent sweep ----------
  // The moving layer reads the word from an attribute, so the page text holds it only once.
  for (const word of all('.shine')) {
    const glint = document.createElement('span')
    glint.className = 'shine-glint'
    glint.setAttribute('aria-hidden', 'true')
    glint.dataset.text = word.textContent ?? ''
    word.append(glint)
  }

  // ---------- Parallax and the reading line ----------
  const slow = all('[data-parallax]').map((el) => ({ el, share: Number(el.dataset.parallax) || 0.12 }))
  for (const { el, share } of slow) el.style.setProperty('--p', String(share))

  const lines = all('[data-progress]')
  if (lines.length) {
    // Only pages a good two screens long get the line. Pictures still loading can make a page
    // longer, so it is measured again once they are in.
    const measure = () => {
      for (const line of lines) line.classList.toggle('is-on', root.scrollHeight > innerHeight * 2.2)
    }
    measure()
    addEventListener('load', measure)
    addEventListener('resize', measure, { passive: true })
  }

  // Where the browser ties animations to the scroll position itself, the stylesheet does both
  // and no scroll listener is needed. Elsewhere, the same result once a frame while scrolling.
  if ((slow.length || lines.length) && !window.CSS?.supports?.('animation-timeline: view()')) {
    const near = new Set<(typeof slow)[number]>()
    const draw = () => {
      const room = root.scrollHeight - innerHeight
      for (const line of lines) line.style.scale = (room > 0 ? clamp(scrollY / room, 0, 1) : 0).toFixed(4) + ' 1'
      for (const { el, share } of near) {
        // The frame, not the picture, says how far through the screen we are: it does not move.
        const r = (el.parentElement ?? el).getBoundingClientRect()
        const through = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1)
        el.style.translate = '0 ' + ((through - 0.5) * share * 100).toFixed(2) + '%'
      }
      return false
    }
    const redraw = () => run(draw)
    for (const item of slow) {
      item.el.style.scale = String(1 + item.share)
      watch(item.el.parentElement ?? item.el, (on) => {
        if (on) near.add(item)
        else near.delete(item)
        redraw()
      })
    }
    addEventListener('scroll', redraw, { passive: true })
    addEventListener('resize', redraw, { passive: true })
    redraw()
  }
}
