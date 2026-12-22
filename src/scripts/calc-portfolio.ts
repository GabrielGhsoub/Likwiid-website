// Portfolio cost calculator: a website builder subscription against a one-time build plus
// yearly hosting, over the years the visitor picks. The visitor types every figure, including
// the build quote, so the page never states a price of its own.
import { chosen, field, fill, formatAmount, out, plural, readStrings, showCurrency, showResults, type Currency, type Field } from './calc'

interface Strings {
  errorNumber: string
  empty: string
  fix: string
  years: Record<string, string>
  subscriptionTotal: string
  buildTotal: string
  breakEvenYear: string
  breakEvenNote: Record<string, string>
  breakEvenLater: string
  breakEvenNow: string
  noBreakEven: string
  noBreakEvenNote: string
}

const FIELDS = ['fee', 'build', 'hosting'] as const
type Name = (typeof FIELDS)[number]
const REQUIRED: readonly Name[] = ['fee', 'build']

// First month in which the subscription total passes the one-time total, or null when it
// never does (the yearly running cost of the build is as high as the subscription or higher).
function breakEvenMonth(yearlyFee: number, build: number, hosting: number): number | null {
  const yearlyGap = yearlyFee - hosting
  if (build === 0) return yearlyGap >= 0 ? 0 : null
  if (yearlyGap <= 0) return null
  return Math.ceil((build * 12) / yearlyGap - 1e-9)
}

const root = document.querySelector<HTMLElement>('[data-calc="portfolio"]')
if (root) {
  const s = readStrings<Strings>(root)
  const lang = root.dataset.lang ?? 'en'
  const fields = Object.fromEntries(FIELDS.map((name) => [name, field(root, `portfolio-${name}`)])) as Record<Name, Field>
  const slider = root.querySelector<HTMLInputElement>('#portfolio-years')!
  const body = root.querySelector<HTMLElement>('[data-rows]')!

  const cell = (cheapest: boolean, share: number, kind: 'sub' | 'own', text: string) => {
    const td = document.createElement('td')
    const amount = document.createElement('span')
    amount.className = cheapest ? 'calc-amount is-low' : 'calc-amount'
    amount.textContent = text
    const bar = document.createElement('span')
    bar.className = `calc-bar calc-bar-${kind}`
    bar.setAttribute('aria-hidden', 'true')
    const filled = document.createElement('span')
    filled.style.width = `${Math.min(100, share * 100)}%`
    bar.append(filled)
    td.append(amount, bar)
    return td
  }

  const update = () => {
    const currency = chosen(root, 'currency') as Currency
    showCurrency(root, currency)
    const years = Number(slider.value)
    const yearsText = plural(lang, s.years, years)
    slider.setAttribute('aria-valuetext', yearsText)
    out(root, 'years', yearsText)

    const values = {} as Record<Name, number | null>
    let hasErrors = false
    for (const name of FIELDS) {
      const value = fields[name].value()
      values[name] = value
      const error = value !== null && Number.isNaN(value) ? s.errorNumber : null
      fields[name].setError(error)
      if (error) hasErrors = true
    }
    const ready = !hasErrors && REQUIRED.every((name) => values[name] !== null)
    showResults(root, ready, hasErrors, s)
    if (!ready) return

    const yearlyFee = values.fee! * (chosen(root, 'portfolio-period') === 'year' ? 1 : 12)
    const build = values.build!
    const hosting = values.hosting ?? 0
    const money = (value: number) => formatAmount(value, lang, currency)
    const rows = Array.from({ length: years }, (_, index) => {
      const year = index + 1
      return { year, subscription: yearlyFee * year, owned: build + hosting * year }
    })
    const last = rows[rows.length - 1]
    const maxTotal = Math.max(last.subscription, last.owned, 1)

    out(root, 'subscriptionLabel', fill(s.subscriptionTotal, { years: yearsText }))
    out(root, 'subscription', money(last.subscription))
    out(root, 'buildLabel', fill(s.buildTotal, { years: yearsText }))
    out(root, 'build', money(last.owned))

    const month = breakEvenMonth(yearlyFee, build, hosting)
    const breakEvenYear = month === null ? null : Math.max(1, Math.ceil(month / 12))
    out(root, 'breakEven', breakEvenYear === null ? s.noBreakEven : fill(s.breakEvenYear, { year: breakEvenYear }))
    let note: string
    if (month === null) note = s.noBreakEvenNote
    else if (month === 0) note = s.breakEvenNow
    else if (breakEvenYear! > years) note = `${plural(lang, s.breakEvenNote, month)} ${fill(s.breakEvenLater, { years: yearsText })}`
    else note = plural(lang, s.breakEvenNote, month)
    out(root, 'breakEvenNote', note)

    body.replaceChildren(
      ...rows.map((row) => {
        const tr = document.createElement('tr')
        const th = document.createElement('th')
        th.scope = 'row'
        th.textContent = String(row.year)
        const low = Math.min(row.subscription, row.owned)
        tr.append(
          th,
          cell(row.subscription <= low, row.subscription / maxTotal, 'sub', money(row.subscription)),
          cell(row.owned <= low, row.owned / maxTotal, 'own', money(row.owned)),
        )
        return tr
      }),
    )
  }

  root.addEventListener('input', update)
  root.addEventListener('change', update)
  root.querySelector('form')?.addEventListener('submit', (event) => event.preventDefault())
  update()
}
