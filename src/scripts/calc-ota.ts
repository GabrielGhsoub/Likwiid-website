// OTA commission calculator: what a property pays booking platforms each year, and what
// moving part of those bookings to direct would keep. Every field starts empty.
import { chosen, field, fill, formatAmount, formatPercent, out, readStrings, showCurrency, showResults, type Currency, type Field } from './calc'

interface Strings {
  errorNumber: string
  errorPercent: string
  empty: string
  fix: string
  percent: string
  commissionNote: string
  keepResult: string
  keepNote: string
  keepNoteFees: string
}

const FIELDS = ['bookings', 'value', 'share', 'commission', 'visibility', 'processing'] as const
type Name = (typeof FIELDS)[number]
const PERCENT: readonly Name[] = ['share', 'commission', 'visibility', 'processing']
const REQUIRED: readonly Name[] = ['bookings', 'value', 'share', 'commission']
// Shares of OTA bookings shown side by side under the slider.
const SHIFT_STEPS = [10, 25, 50]

const root = document.querySelector<HTMLElement>('[data-calc="ota"]')
if (root) {
  const s = readStrings<Strings>(root)
  const lang = root.dataset.lang ?? 'en'
  const fields = Object.fromEntries(FIELDS.map((name) => [name, field(root, `ota-${name}`)])) as Record<Name, Field>
  const slider = root.querySelector<HTMLInputElement>('#ota-shift')!
  const percent = (value: number) => fill(s.percent, { value })

  const update = () => {
    const currency = chosen(root, 'currency') as Currency
    showCurrency(root, currency)
    const shift = Number(slider.value)
    const shiftText = percent(shift)
    slider.setAttribute('aria-valuetext', shiftText)
    out(root, 'shift', shiftText)

    const values = {} as Record<Name, number | null>
    let hasErrors = false
    for (const name of FIELDS) {
      const value = fields[name].value()
      values[name] = value
      let error: string | null = null
      if (value !== null && Number.isNaN(value)) error = s.errorNumber
      else if (value !== null && PERCENT.includes(name) && value > 100) error = s.errorPercent
      fields[name].setError(error)
      if (error) hasErrors = true
    }
    const ready = !hasErrors && REQUIRED.every((name) => values[name] !== null)
    showResults(root, ready, hasErrors, s)
    if (!ready) return

    // Revenue that comes in through the platforms, and the total rate they take from it.
    const otaRevenue = (values.bookings! * values.value! * values.share!) / 100
    const rate = (values.commission ?? 0) + (values.visibility ?? 0)
    const processing = values.processing ?? 0
    const keptAt = (share: number) => ((otaRevenue * share) / 100) * ((rate - processing) / 100)
    const money = (value: number) => formatAmount(value, lang, currency)

    out(root, 'commission', money((otaRevenue * rate) / 100))
    out(root, 'commissionNote', fill(s.commissionNote, { rate: formatPercent(rate, lang), revenue: money(otaRevenue) }))
    out(root, 'keepLabel', fill(s.keepResult, { shift: shiftText }))
    out(root, 'keep', money(keptAt(shift)))
    out(
      root,
      'keepNote',
      processing > 0
        ? fill(s.keepNoteFees, { saved: money((otaRevenue * shift * rate) / 10000), fees: money((otaRevenue * shift * processing) / 10000) })
        : s.keepNote,
    )
    for (const step of SHIFT_STEPS) out(root, `range-${step}`, money(keptAt(step)))
  }

  root.addEventListener('input', update)
  root.addEventListener('change', update)
  root.querySelector('form')?.addEventListener('submit', (event) => event.preventDefault())
  update()
}
