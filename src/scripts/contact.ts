// The contact form: checks the three required fields, drops obvious bots, posts the message
// and swaps the form for a thank-you. Without script the form still shows, with the email
// address and WhatsApp beside it.
import { getAttribution } from './attribution'

const REQUEST_TIMEOUT_MS = 10_000
// A person cannot fill the form this fast. With the hidden field this stops most bots
// before anything is sent.
const MIN_ELAPSED_MS = 1_200
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Field = 'name' | 'email' | 'message'

function track(event: string, data?: Record<string, string>) {
  try {
    window.umami?.track(event, data)
  } catch {
    // Analytics must never break the page.
  }
}

const form = document.querySelector<HTMLFormElement>('[data-contact-form]')
if (form) {
  const shownAt = Date.now()
  const endpoint = form.dataset.endpoint ?? ''
  const done = document.querySelector<HTMLElement>('[data-contact-done]')
  const failed = form.querySelector<HTMLElement>('[data-contact-failed]')
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')
  const buttonLabel = button?.querySelector<HTMLElement>('[data-label]')
  const idleLabel = buttonLabel?.textContent ?? ''

  const value = (data: FormData, name: string, max: number) => String(data.get(name) ?? '').trim().slice(0, max)

  const setError = (field: Field, message: string) => {
    const input = form.elements.namedItem(field) as HTMLElement | null
    const note = form.querySelector<HTMLElement>('[data-error="' + field + '"]')
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false')
    if (note) {
      note.textContent = message
      note.hidden = !message
    }
  }

  // A field's error goes as soon as the field is corrected.
  form.addEventListener('input', (event) => {
    const field = (event.target as HTMLInputElement | null)?.name as Field | undefined
    if (field && form.querySelector('[data-error="' + field + '"]:not([hidden])')) setError(field, '')
  })

  const showDone = () => {
    form.hidden = true
    if (done) {
      done.hidden = false
      done.focus()
    }
  }

  const setBusy = (busy: boolean) => {
    if (!button) return
    // A disabled button drops the keyboard's place: hand it back when the button returns.
    const held = busy ? document.activeElement === button : button.dataset.held === '1'
    button.dataset.held = busy && held ? '1' : ''
    button.disabled = busy
    if (!busy && held && !form.hidden) button.focus()
    button.setAttribute('aria-busy', String(busy))
    if (buttonLabel) buttonLabel.textContent = busy ? (form.dataset.sending ?? idleLabel) : idleLabel
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const name = value(data, 'name', 200)
    const email = value(data, 'email', 200)
    const message = value(data, 'message', 5000)

    const errors: Record<Field, string> = {
      name: name ? '' : (form.dataset.errName ?? ''),
      email: !email ? (form.dataset.errEmail ?? '') : EMAIL.test(email) ? '' : (form.dataset.errEmailInvalid ?? ''),
      message: message ? '' : (form.dataset.errMessage ?? ''),
    }
    const fields: Field[] = ['name', 'email', 'message']
    for (const field of fields) setError(field, errors[field])
    const firstInvalid = fields.find((field) => errors[field])
    if (firstInvalid) {
      ;(form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus()
      return
    }

    const locale = document.documentElement.lang
    const projectType = String(data.get('projectType') ?? '')
    const attribution = getAttribution()
    const eventData: Record<string, string> = { projectType, locale }
    for (const [key, v] of Object.entries(attribution)) if (v) eventData[key] = v
    track('contact-submit', eventData)

    // A filled hidden field or a near-instant send is a bot: show the thank-you so it
    // learns nothing, and send nothing.
    if (String(data.get('website') ?? '').trim() !== '' || Date.now() - shownAt < MIN_ELAPSED_MS) {
      showDone()
      return
    }

    if (failed) failed.hidden = true
    setBusy(true)
    const controller = new AbortController()
    // A hung server ends in an error instead of a button stuck on "Sending".
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // The form no longer asks for a budget; the field stays in the message, empty.
        body: JSON.stringify({
          name,
          email,
          company: value(data, 'company', 200),
          projectType,
          budget: '',
          message,
          website: '',
          elapsedMs: Date.now() - shownAt,
          attribution: { ...attribution, locale },
        }),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('send failed')
      track('contact-success')
      showDone()
    } catch {
      track('contact-error')
      if (failed) failed.hidden = false
    } finally {
      clearTimeout(timeout)
      setBusy(false)
    }
  })

  document.querySelector<HTMLButtonElement>('[data-contact-again]')?.addEventListener('click', () => {
    form.reset()
    form.hidden = false
    if (done) done.hidden = true
    ;(form.elements.namedItem('name') as HTMLElement | null)?.focus()
  })
}

export {}
