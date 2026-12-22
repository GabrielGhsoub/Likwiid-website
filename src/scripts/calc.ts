// Shared helpers for the /tools/ calculators. Everything runs in the browser on the numbers
// the visitor types: nothing is sent, stored or prefilled with example amounts.

export const CURRENCY_SYMBOLS = { none: '', EUR: '€', GBP: '£', USD: '$' } as const
export type Currency = keyof typeof CURRENCY_SYMBOLS

// Arabic keeps Western digits, the ones the fields accept when typed.
const NUMBER_LOCALES: Record<string, string> = {
  en: 'en-GB',
  pt: 'pt-PT',
  es: 'es-ES',
  it: 'it-IT',
  fr: 'fr-FR',
  de: 'de-DE',
  nl: 'nl-NL',
  el: 'el-GR',
  ar: 'ar-u-nu-latn',
}
const locale = (lang: string) => NUMBER_LOCALES[lang] ?? 'en-GB'

/**
 * Reads a number the way people type it in any of the site's languages: "1500", "1 500",
 * "1.500", "1,500", "149,90", "1.234,56" or "1,234.56". When both separators appear, the last
 * one is the decimal mark. A lone separator followed by exactly three digits is a thousands
 * separator; any other lone separator is the decimal mark. Returns null for an empty field
 * and NaN for anything that is not a non-negative number.
 */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/[\s\u00a0\u202f'%]/g, '')
  if (!s) return null
  if (!/^\d*[.,]?\d*(?:[.,]\d+)*$/.test(s)) return Number.NaN
  const lastDot = s.lastIndexOf('.')
  const lastComma = s.lastIndexOf(',')
  let normalized: string
  if (lastDot !== -1 && lastComma !== -1) {
    const decimal = lastDot > lastComma ? '.' : ','
    const thousands = decimal === '.' ? ',' : '.'
    normalized = s.split(thousands).join('').replace(decimal, '.')
  } else {
    const sep = lastDot !== -1 ? '.' : lastComma !== -1 ? ',' : ''
    const parts = sep ? s.split(sep) : [s]
    const isThousands = parts.length > 2 || (parts.length === 2 && parts[0] !== '' && parts[0] !== '0' && parts[1].length === 3)
    normalized = isThousands ? parts.join('') : parts.join('.')
  }
  const value = Number(normalized)
  return Number.isFinite(value) && value >= 0 ? value : Number.NaN
}

/** An amount in the visitor's language, with the chosen currency or none. */
export function formatAmount(value: number, lang: string, currency: Currency): string {
  if (currency === 'none') return new Intl.NumberFormat(locale(lang), { maximumFractionDigits: 0 }).format(value)
  return new Intl.NumberFormat(locale(lang), { style: 'currency', currency, maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(value)
}

export const formatPercent = (value: number, lang: string): string =>
  new Intl.NumberFormat(locale(lang), { style: 'percent', maximumFractionDigits: 1 }).format(value / 100)

/** Fills {{name}} placeholders in a sentence. */
export const fill = (text: string, vars: Record<string, string | number>): string =>
  text.replace(/\{\{(\w+)\}\}/g, (_, name: string) => String(vars[name] ?? ''))

/** Picks the wording for a count ("1 year", "2 years") by the language's own plural rules. */
export function plural(lang: string, forms: Record<string, string>, count: number): string {
  const form = forms[new Intl.PluralRules(lang).select(count)] ?? forms.other
  return fill(form, { count })
}

/** The page's own sentences, written into the calculator by the server in the page's language. */
export function readStrings<T>(root: HTMLElement): T {
  return JSON.parse(root.dataset.strings ?? '{}') as T
}

/** One number field: its typed text, and a way to show or clear its error. */
export interface Field {
  input: HTMLInputElement
  value: () => number | null
  setError: (message: string | null) => void
}

export function field(root: HTMLElement, id: string): Field {
  const input = root.querySelector<HTMLInputElement>(`#${id}`)!
  const error = root.querySelector<HTMLElement>(`#${id}-error`)!
  const hint = root.querySelector<HTMLElement>(`#${id}-hint`)
  return {
    input,
    value: () => parseNumber(input.value),
    setError(message) {
      error.hidden = !message
      error.textContent = message ?? ''
      if (message) input.setAttribute('aria-invalid', 'true')
      else input.removeAttribute('aria-invalid')
      const described = [hint ? hint.id : null, message ? error.id : null].filter(Boolean).join(' ')
      if (described) input.setAttribute('aria-describedby', described)
      else input.removeAttribute('aria-describedby')
    },
  }
}

/** The chosen radio of a group, e.g. the currency. */
export const chosen = (root: HTMLElement, name: string): string =>
  root.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? ''

/** Shows the chosen currency's symbol in front of every money field. */
export function showCurrency(root: HTMLElement, currency: Currency) {
  for (const el of root.querySelectorAll<HTMLElement>('[data-prefix]')) {
    el.textContent = CURRENCY_SYMBOLS[currency]
    el.hidden = currency === 'none'
  }
}

/** Writes a result into the element marked data-out="name". */
export function out(root: HTMLElement, name: string, text: string) {
  const el = root.querySelector<HTMLElement>(`[data-out="${name}"]`)
  if (el) el.textContent = text
}

/** Switches between the empty message, the "fix a field" message and the results. */
export function showResults(root: HTMLElement, ready: boolean, hasErrors: boolean, messages: { empty: string; fix: string }) {
  const empty = root.querySelector<HTMLElement>('[data-empty]')!
  empty.hidden = ready
  empty.textContent = hasErrors ? messages.fix : messages.empty
  for (const el of root.querySelectorAll<HTMLElement>('[data-results]')) el.hidden = !ready
}
