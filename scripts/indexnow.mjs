// Pings IndexNow (Bing, Yandex, Seznam, Naver) with every URL in the sitemap.
// Runs after each deploy; the key file in public/ proves ownership of the host.
import { existsSync, readFileSync } from 'node:fs'

const HOST = 'likwiid.com'
const KEY = '80071f088769e7886d9ca3b8dbbbacc6'

// The sitemap is made by the build. After a deploy there is no build folder here, so the
// live one is read instead.
const built = new URL('../dist/sitemap.xml', import.meta.url)
const sitemap = existsSync(built) ? readFileSync(built, 'utf8') : await (await fetch(`https://${HOST}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})

console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`)
if (!res.ok) {
  console.log(await res.text())
  process.exit(1)
}
