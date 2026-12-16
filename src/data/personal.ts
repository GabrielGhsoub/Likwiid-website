// Founder facts shown on the home page Founder block and the Contact page.
// Translatable copy (role, bio) lives in the locale files under `founder`.
export const founder = {
  name: 'Gabriel Ghoussoub',
  location: 'Beirut, Lebanon',
  photo: '/gabriel.webp',
  photoWidth: 1230,
  photoHeight: 1308,
} as const

// Held by Gabriel, not by Likwiid, so the copy must name him. Valid until 8 December 2027:
// renew it or take the line off /software/ by then.
export const founderCertificateUrl = 'https://www.credly.com/badges/2b088ed4-7cac-4ec2-844a-d00c9cf317f5'

// Cofounder. Title and bio lines are still to come; the locale files carry
// the current one-line description.
export const cofounder = {
  name: 'Emile Bechaalany',
  photo: '/emile.webp',
  photoWidth: 640,
  photoHeight: 640,
} as const
