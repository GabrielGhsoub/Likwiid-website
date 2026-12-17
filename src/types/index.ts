import type { Lang } from '../i18n/detectLanguage'

export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  longDescription: string
  icon: string
  techStack: string[]
  deliverables: string[]
}

export type ProjectStatus = 'live' | 'shipped' | 'pilot' | 'inDevelopment'

export interface Project {
  id: string
  slug: string
  title: string
  // Case study h1 when it should say more than the card title: what was built, and for whom.
  headline?: string
  // Phone screenshot shown on the first screen of a case study written for owners.
  heroImage?: string
  subtitle: string
  client: string
  // Honest delivery state shown on the work index: 'live' = running in production or in
  // app stores, 'shipped' = finished build not publicly released, 'pilot' = in daily use in one pilot
  // installation, 'inDevelopment'.
  status: ProjectStatus
  category: ProjectCategory
  year: string
  description: string
  challenge: string
  approach: string
  results: string
  businessResult?: string
  techStack: string[]
  images: string[]
  previewImage?: string
  previewAlt?: string
  // A short screen recording of the real product, shown above the screenshots on the
  // case study page. Leave it out and the page renders as before.
  video?: ProjectVideo
  // Shown in the "Selected work" block on Home.
  featured: boolean
  platform: 'mobile' | 'web'
  platformLabel?: string
  liveUrl?: string
  liveLabel?: string
  // App Store listing for an app whose liveUrl already points elsewhere (e.g. its source on
  // GitHub). Shown with the same "App Store" label as a liveUrl that has no liveLabel.
  iosUrl?: string
  // The product page on this site, when the project is also one of our products.
  productPage?: { name: string; path: string }
  androidUrl?: string
  // Label for androidUrl when it is not a Play Store listing (e.g. an APK on GitHub Releases).
  androidLabel?: string
  // A second product shipped as part of the same engagement (e.g. an admin portal),
  // rendered as its own section with its own screenshots on the case study page.
  companion?: ProjectCompanion
  // --- Rich case-study fields (optional; sections hide gracefully when absent) ---
  oneLiner?: string
  role?: string
  metrics?: ProjectMetric[]
  keyFeatures?: ProjectFeature[]
  architecture?: ProjectArchitectureNote[]
  highlights?: string[]
  // The app is published as free and open source software: the case study links to its
  // section on /open-source/ (anchor = the app's key in src/data/openSource.ts).
  openSource?: ProjectOpenSource
  // Client words for the case study. Only ever a real quote the client approved for
  // publication; leave it out until then and the section does not render.
  quote?: ProjectQuote
  // A second, shorter quote from the same client, under the same rule.
  secondQuote?: ProjectQuote
  // Written for business owners: the case study leaves the tech tags out of its header and
  // ends on the booking product instead of the next project.
  forOwners?: boolean
}

/**
 * A client quote shown as a pull quote on a client case study page.
 *
 * - `text`: the quote per site language, e.g. `{ en: '...', fr: '...' }`. At least one
 *   language is required. The page language is used when present, then English, then
 *   whichever language the client wrote it in (marked with a `lang` attribute).
 * - `name`: the person quoted, exactly as they agreed to be named.
 * - `role`: their job title or relationship to the project.
 * - `company`: optional organization, shown after the role.
 * - `photo`: optional path under /public to a small square headshot.
 * - `originalLang`: the language the client wrote in. Other languages are shown with a
 *   "translated" note.
 */
export interface ProjectQuote {
  text: ProjectQuoteText
  name: string
  role: string
  company?: string
  photo?: string
  originalLang?: Lang
}

export type ProjectQuoteText = Partial<Record<Lang, string>>

/**
 * A screen recording for a case study page.
 *
 * - `src`: path under /public to an H.264 MP4 with no audio track.
 * - `poster`: path under /public to the still shown before the visitor presses play.
 * - `width`, `height`: pixel size of the video file, so the page reserves the space.
 * - `seconds`: length of the recording, shown in the label under it.
 * - `simulated`: true when the recording was made in a simulator with simulated
 *   sensor data, so the label says so.
 * - `demoData`: true when the recording shows invented demo data on a local
 *   backend instead of the live service, so the label says so.
 * - `simulator`: true when it was recorded in the iOS simulator and neither flag above
 *   applies, so the label still says so.
 * - `shortened`: true when waiting time was cut out; a short fade to black marks each
 *   cut and the label says so.
 * - `replay`: true when real recorded sensor data is replayed into the simulator,
 *   with the map blurred, so the label says so.
 * - `hardCuts`: true when waiting time was cut out with hard cuts instead of fades,
 *   so the label says the jumps in the clock are the cuts.
 */
export interface ProjectVideo {
  src: string
  poster: string
  width: number
  height: number
  seconds: number
  simulated?: boolean
  demoData?: boolean
  simulator?: boolean
  shortened?: boolean
  replay?: boolean
  hardCuts?: boolean
}

export interface ProjectOpenSource {
  name: string
  anchor: string
}

export interface ProjectCompanion {
  title: string
  summary: string
  platform: 'mobile' | 'web'
  images: string[]
}

export interface ProjectMetric {
  value: string
  label: string
  basis?: string
}

export interface ProjectFeature {
  title: string
  description?: string
}

export interface ProjectArchitectureNote {
  area: string
  detail?: string
}

export type ProjectCategory = 'Enterprise' | 'Mobile' | 'IoT' | 'AI' | 'All'

export interface ContactFormData {
  name: string
  email: string
  company: string
  projectType: string
  budget: string
  message: string
}

export interface ContactSubmitPayload extends ContactFormData {
  // Honeypot field: must stay empty for real humans. Bots that auto-fill it are dropped.
  website?: string
  // Milliseconds from form render to submit - near-instant submits are almost always bots.
  elapsedMs?: number
  // Campaign tags and landing page captured from the visit (see utils/analytics.ts).
  attribution?: ContactAttribution
}

export interface ContactAttribution {
  source?: string
  medium?: string
  campaign?: string
  content?: string
  term?: string
  ref?: string
  landingPage?: string
  referrer?: string
  // Site language the visitor was reading when they sent the form.
  locale?: string
}
