// Old addresses of removed or renamed pages. Each is a tiny standalone page that sends
// readers on at once and tells search engines where the content now lives.
import type { APIRoute } from 'astro'
import { abs } from '../../lib/site'
import { MOVED } from '../../lib/routes'

export const getStaticPaths = () => Object.entries(MOVED).map(([moved, to]) => ({ params: { moved }, props: to }))

export const GET: APIRoute = ({ props }) => {
  const target = abs(props.target as string)
  const canonical = abs((props.canonical as string | undefined) ?? (props.target as string))
  const body = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Moved | Likwiid</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${canonical}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body>
    <p>This page has moved. <a href="${target}">Continue to ${target}</a>.</p>
  </body>
</html>
`
  return new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}
