// Likwiid Home screenshots: the real app and wall screen showing the built-in demo house.
// Each has a smaller copy for phones (<name>-800.webp for the wall, <name>-400.webp for the phone).
const DIR = '/images/projects/pie-home'

export const wallShot = (name: string) => ({
  src: `${DIR}/wall-${name}.webp`,
  srcSet: `${DIR}/wall-${name}-800.webp 800w, ${DIR}/wall-${name}.webp 1600w`,
  width: 1600,
  height: 938,
})

export const phoneShot = (name: string) => ({
  src: `${DIR}/phone-${name}.webp`,
  srcSet: `${DIR}/phone-${name}-400.webp 400w, ${DIR}/phone-${name}.webp 720w`,
  width: 720,
  height: 1600,
})
