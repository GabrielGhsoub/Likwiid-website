import { ogImageFor } from '../lib/site'
// What search engines and share previews are told about each case study.

/** English page heading and description. Other languages read projectsData.<slug> in their locale file. */
export const CASE_STUDY_SEO: Record<string, { heading: string; description: string }> = {
  parallel: {
    heading: 'Parallel Ski App',
    description:
      "Parallel is a ski and snowboard app for Lebanon's six resorts: snow forecasts, 3D maps and a live squad map, on iOS and Android. Built for Parallel Inc.",
  },
  'padel-booking': {
    heading: 'Padel Booking Platform',
    description:
      'A booking and league app for padel players and clubs in Lebanon, live on the App Store and Google Play, with a web admin portal for league organizers.',
  },
  'escuela-nautica-valencia': {
    heading: 'Boat Licence School Booking System',
    description:
      'A booking page for a boat licence school in Valencia: students pick a course day, enter their details and pay a seat deposit by card. Live since October 2026.',
  },
  'gite-de-la-gorge': {
    heading: 'Hiking Gîte Website',
    description:
      "For a family hiking gîte in Morocco's Middle Atlas: the three website changes the owner asked for, and a phone first preview of its own content.",
  },
  'gcg-website': {
    heading: 'GCG Website',
    description:
      'Case study: the GCG website, a living lab notebook for a science education and research firm, with a live drawing on every page and a load of about a second.',
  },
  'rag-regulation': {
    heading: 'EU Regulation Q&A',
    description:
      'Open source question answering over five EU acts in English and German, with answers that cite the exact article and paragraph. Java, Spring AI, pgvector.',
  },
  voxflow: {
    heading: 'VoxFlow',
    description:
      'A private, offline app that guides people through 10 minutes of daily voice practice, with recordings that never leave the phone.',
  },
  basemile: {
    heading: 'BaseMile',
    description:
      'BaseMile is a free, open source running coach that guides each run by heart rate from a Bluetooth chest strap. No account, no server, data on the phone.',
  },
  plateclimb: {
    heading: 'PlateClimb',
    description:
      'PlateClimb is a free, open source workout app for the 12 week Foundational Fitness program. Every lift prescribed, fully offline, no account.',
  },
  woop: {
    heading: 'WOOP',
    description:
      'WOOP is a free, open source Android planner for WOOP goal setting: if-then plans, check-ins and reminders. No internet permission, no account.',
  },
  breathebreak: {
    heading: 'BreatheBreak',
    description:
      'A Mac menu bar app that reminds desk workers to take short breathing breaks, and stays quiet during calls and Focus mode.',
  },
  'sems-energy-management': {
    heading: 'Likwiid Home: local home automation',
    description:
      'Case study: Likwiid Home, a home hub that runs every day in a pilot home in Lebanon, with power per circuit, room control and a 7 inch wall screen.',
  },
}

const GPL = 'https://spdx.org/licenses/GPL-3.0-or-later.html'
/** Open source case studies: where the code lives and under which licence. */
export const SOURCE_CODE: Record<string, { repo: string; license: string; languages: string[] }> = {
  'rag-regulation': { repo: 'https://github.com/likwiid/rag-regulation', license: 'https://spdx.org/licenses/MIT.html', languages: ['Java', 'TypeScript', 'SQL'] },
  basemile: { repo: 'https://github.com/likwiid/basemile', license: GPL, languages: ['TypeScript'] },
  plateclimb: { repo: 'https://github.com/likwiid/plateclimb', license: GPL, languages: ['TypeScript'] },
  woop: { repo: 'https://github.com/likwiid/woop', license: GPL, languages: ['Kotlin'] },
}

/** The day each screen recording was put on the site. The recording itself is the project's `video`. */
export const VIDEO_UPLOAD_DATES: Record<string, string> = {
  'padel-booking': '2026-12-01',
  basemile: '2026-12-01',
  plateclimb: '2026-12-01',
}

// Share pictures. A page without one of its own uses the studio picture.
const OG: Record<string, string> = {
  'sems-energy-management': 'og-likwiid-home.png',
  basemile: 'og-basemile.png',
  plateclimb: 'og-plateclimb.png',
  woop: 'og-woop.png',
  'rag-regulation': 'og-rag-regulation.png',
  'gite-de-la-gorge': 'og-gite.png',
  parallel: 'og-parallel.png',
  'escuela-nautica-valencia': 'og-escuela.png',
  'padel-booking': 'og-padel.png',
}
// Pictures whose words are translated.
const OG_TRANSLATED = ['sems-energy-management', 'escuela-nautica-valencia']

export function caseStudyOgImage(slug: string, lang: string): string | undefined {
  const file = OG[slug]
  if (!file) return undefined
  return OG_TRANSLATED.includes(slug) ? ogImageFor(file.replace('.png', ''), lang) : file
}
