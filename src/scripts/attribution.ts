// Where a visit came from.
//
// Outreach links carry utm_* parameters or a short ?ref= tag. We keep the first set seen in
// this browser session, plus the landing page and the outside referrer, so a contact form
// sent three pages later still says which campaign brought the visitor. Nothing here
// identifies a person and it lives in sessionStorage, so it is gone when the tab closes.

export interface Attribution {
  source?: string
  medium?: string
  campaign?: string
  content?: string
  term?: string
  ref?: string
  landingPage?: string
  referrer?: string
}

const STORAGE_KEY = 'likwiid.attribution'
const MAX_LENGTH = 120
const PARAMS: Record<string, keyof Attribution> = {
  utm_source: 'source',
  utm_medium: 'medium',
  utm_campaign: 'campaign',
  utm_content: 'content',
  utm_term: 'term',
  ref: 'ref',
}

function clean(value: string | null | undefined): string | undefined {
  if (!value) return undefined
  const printable = Array.from(value).filter((ch) => {
    const code = ch.charCodeAt(0)
    return code >= 32 && code !== 127
  })
  return printable.join('').trim().slice(0, MAX_LENGTH) || undefined
}

function readStored(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Attribution) : null
  } catch {
    return null
  }
}

function outsideReferrer(): string | undefined {
  try {
    if (!document.referrer) return undefined
    const ref = new URL(document.referrer)
    return ref.hostname === location.hostname ? undefined : clean(ref.hostname)
  } catch {
    return undefined
  }
}

/** Runs on every page. Does nothing when the session already has its tags and the URL brings no new ones. */
export function captureAttribution(): void {
  const params = new URLSearchParams(location.search)
  const fromUrl: Attribution = {}
  for (const [param, key] of Object.entries(PARAMS)) {
    const value = clean(params.get(param))
    if (value) fromUrl[key] = value
  }
  const stored = readStored()
  if (stored && Object.keys(fromUrl).length === 0) return
  // A tagged URL is the real entry point, so it replaces the landing page an earlier page
  // without tags recorded in the same session.
  const next: Attribution = {
    ...stored,
    ...fromUrl,
    landingPage: clean(location.pathname + location.search),
    referrer: outsideReferrer() ?? stored?.referrer,
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Private mode or blocked storage: this is best effort.
  }
}

export const getAttribution = (): Attribution => readStored() ?? {}
