export const SITE = {
  name: 'Likwiid',
  title: 'Likwiid | Software Studio',
  description:
    'Likwiid is a founder-led studio in Beirut that builds booking pages and websites for small hotels, guesthouses, tour operators and schools.',
  url: 'https://likwiid.com',
} as const

export const SOCIAL = {
  github: 'https://github.com/GabrielGhsoub',
  linkedin: 'https://linkedin.com/in/gabriel-ghoussoub',
  email: 'gabriel@likwiid.com',
  whatsapp: 'https://wa.me/96176160979',
  phone: '+961 76 160 979',
} as const

// Owner words only. `key` is the nav.* label; `sections` are the paths (and their children)
// that mark the link as the current page, so /direct/guesthouses/ marks Booking pages.
// Prices lands on the price block of /direct/ (PriceBlock's default id="price").
export const NAV_LINKS = [
  { key: 'work', path: '/work', sections: ['/work', '/software'] },
  { key: 'direct', path: '/direct', sections: ['/direct'] },
  { key: 'prices', path: '/direct#price', sections: [] },
  { key: 'pieHome', path: '/pie-home', sections: ['/pie-home'] },
  { key: 'guides', path: '/guides', sections: ['/guides', '/tools'] },
  { key: 'contact', path: '/contact', sections: ['/contact'] },
] as const

export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || 'https://api.likwiid.com/submit'
