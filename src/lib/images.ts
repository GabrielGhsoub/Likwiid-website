import { existsSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

// Pixel size of a picture in public/, read once while the site is built, so every <img> can
// reserve its space and nothing jumps while the page loads.
const cache = new Map<string, Promise<{ width: number; height: number } | undefined>>()

export function imageSize(src: string) {
  let size = cache.get(src)
  if (!size) {
    const file = join(process.cwd(), 'public', src)
    size = existsSync(file)
      ? sharp(file)
          .metadata()
          .then((m) => (m.width && m.height ? { width: m.width, height: m.height } : undefined))
      : Promise.resolve(undefined)
    cache.set(src, size)
  }
  return size
}
