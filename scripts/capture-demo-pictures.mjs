// Takes the pictures of the Likwiid Direct demos again, so the dates in them stay in the future.
//
// The demos at direct.likwiid.com move their own dates forward. The pictures of them on the site
// do not, so every deploy of main runs this before the build, and a weekly run in
// .github/workflows/deploy.yml deploys on its own. The copies in git are only a starting point.
//
// By hand, with Google Chrome installed:  npm run demo-pictures
//
// If a picture cannot be taken, the one that is live on likwiid.com is used instead and this
// exits with 1. The weekly run then stops before it deploys anything; a push still goes out.
import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const DEMOS = 'https://direct.likwiid.com/p'
const SITE = 'https://likwiid.com'
const PUBLIC = new URL('../public/', import.meta.url)
const ATTEMPTS = 2
// Late in a month most of its days are greyed out, and the picture has to last until the next run.
const MIN_DAYS_LEFT = 14

const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
const DESKTOP = { viewport: { width: 1280, height: 900 } }

const slug = (name) => name.toLowerCase().replace(' ', '-')
// By class, because the button's label is translated.
const nextMonth = (page) => page.locator('.lkd-cal-nav').last().click()
const day = (page, n) => page.getByRole('grid').getByRole('button', { name: new RegExp(`^${n} `) })

/** First step of a calendar demo, on the next month when this one is nearly over. */
async function calendar(page) {
  const daysLeft = await page.evaluate(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() - now.getDate()
  })
  if (daysLeft < MIN_DAYS_LEFT) await nextMonth(page)
}

/** The extras step of a three night stay next month, with two extras ticked. */
async function stayWithExtras(page) {
  await nextMonth(page)
  await day(page, 12).click()
  await day(page, 15).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('listitem').filter({ hasText: 'Vinha Room' }).getByRole('button', { name: 'Select' }).click()
  // The text, not the checkbox: the demo draws its own box over the real one.
  await page.getByText('Wine tasting', { exact: true }).click()
  await page.getByText('Breakfast hamper', { exact: true }).click()
}

// Languages: the same list as DEMO_PHONE_LANGS in src/data/directDemos.ts.
const phone = (name, lang, steps) => ({
  name,
  lang,
  steps,
  screen: PHONE,
  files: [{ path: `images/direct-demos/${slug(name)}-${lang}.webp`, width: 600, height: 1298 }],
})
// Sizes: the same as DIRECT_DEMO_CARDS there, and the 640 and 1280 wide previews the pages name in srcset.
const preview = (name, file, width, height, steps) => ({
  name,
  lang: 'en',
  steps,
  screen: DESKTOP,
  files: [
    { path: `${file}.jpg`, width, height },
    { path: `${file}.webp`, width, height },
    { path: `${file}-640.webp`, width: 640, height: Math.round((height * 640) / width) },
  ],
})

const PICTURES = [
  ...['en', 'es'].map((lang) => phone('Escuela Likwiid', lang)),
  ...['en', 'es', 'pt'].map((lang) => phone('Quinta Likwiid', lang, calendar)),
  ...['en', 'es', 'pt'].map((lang) => phone('Atelier Likwiid', lang, calendar)),
  preview('Quinta Likwiid', 'direct-demo-preview', 1280, 900, stayWithExtras),
  preview('Atelier Likwiid', 'direct-demo-atelier-preview', 1200, 844, calendar),
]

/** Opens the demo as a new visitor and returns every file of the picture, ready to write. */
async function capture({ name, lang, steps, screen, files }) {
  // The Chrome that GitHub's runners and most computers already have, so nothing is downloaded.
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage({
      ...screen,
      deviceScaleFactor: 2,
      colorScheme: 'light',
      reducedMotion: 'reduce',
      timezoneId: 'Europe/Madrid',
    })
    // Short waits: when a demo has changed, all ten pictures fail and a push waits for every one.
    page.setDefaultNavigationTimeout(15_000)
    page.setDefaultTimeout(5_000)
    // The status is no use here: GitHub Pages answers 404 for these addresses and still shows the demo.
    await page.goto(`${DEMOS}/${slug(name)}?lang=${lang}`, { waitUntil: 'networkidle' })
    // The right demo, in the right language, with the badge that says it is one.
    await page.locator('.lkd-wordmark', { hasText: name }).waitFor()
    await page.locator('.lkd-demo-badge').waitFor()
    await page.locator('.lkd-langmenu-trigger', { hasText: new RegExp(lang.toUpperCase()) }).waitFor()
    await steps?.(page)
    await page.evaluate(async () => {
      await document.fonts.ready
      document.activeElement?.blur()
      window.scrollTo(0, 0)
    })
    await page.mouse.move(0, 0)
    await page.waitForTimeout(500)
    const shot = await page.screenshot()
    return await Promise.all(
      files.map(async ({ path, width, height }) => {
        const image = sharp(shot).resize(width, height, { fit: 'fill' })
        const encoded = path.endsWith('.jpg')
          ? image.jpeg({ quality: 85, mozjpeg: true })
          : image.webp({ quality: 82, effort: 6 })
        return { path, data: await encoded.toBuffer() }
      }),
    )
  } finally {
    await browser.close()
  }
}

/** The same picture as the site shows now: newer than the copy in git, which is from the first run. */
async function downloadLive({ files }) {
  return Promise.all(
    files.map(async ({ path }) => {
      const response = await fetch(`${SITE}/${path}`)
      if (!response.ok) throw new Error(`${SITE}/${path} answered ${response.status}`)
      return { path, data: Buffer.from(await response.arrayBuffer()) }
    }),
  )
}

const save = (images) => Promise.all(images.map(({ path, data }) => writeFile(new URL(path, PUBLIC), data)))
// Playwright says what it was waiting for on the lines after the first.
const reason = (error) => String(error?.message ?? error).split('\n').slice(0, 3).join(' ')

async function captureWithRetries(picture) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await capture(picture)
    } catch (error) {
      if (attempt === ATTEMPTS) throw error
      console.log(`${picture.name} ${picture.lang}: attempt ${attempt} failed, ${reason(error)}`)
    }
  }
}

let failed = 0
for (const picture of PICTURES) {
  const label = picture.files[0].path
  try {
    await save(await captureWithRetries(picture))
    console.log(`taken   ${label}`)
  } catch (error) {
    failed += 1
    // "::warning::" shows the line on the GitHub run page.
    console.log(`::warning::Demo picture not taken: ${label}. ${reason(error)}`)
    await downloadLive(picture).then(save).then(
      () => console.log(`kept    ${label} as it is on the site now`),
      (liveError) => console.log(`kept    ${label} as it is in git. ${reason(liveError)}`),
    )
  }
}
console.log(`${PICTURES.length - failed} of ${PICTURES.length} demo pictures taken`)
process.exitCode = failed ? 1 : 0
