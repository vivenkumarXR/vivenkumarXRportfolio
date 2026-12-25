// Runs after `vite build`.
// GitHub Pages only serves files that exist, so every page of the app needs its own index.html.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const site = 'https://vivenkumarxr.com'

const home = await readFile(path.join(dist, 'index.html'), 'utf8')
const pages = JSON.parse(await readFile(path.join(root, 'src/pages/meta.json'), 'utf8'))

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Replace exactly one match, and stop the build if index.html no longer looks as expected. */
function swap(html, pattern, replacement) {
  if (html.match(new RegExp(pattern, 'g'))?.length !== 1) throw new Error(`postbuild: expected one match for ${pattern}`)
  return html.replace(new RegExp(pattern), (_, before, after) => before + replacement + after)
}

for (const [route, { title, description }] of Object.entries(pages)) {
  if (route === '/') continue
  const url = `${site}${route}/`
  let html = home
  html = swap(html, '(<title>)[^<]*(</title>)', escape(title))
  html = swap(html, '(<meta name="description" content=")[^"]*(")', escape(description))
  html = swap(html, '(<link rel="canonical" href=")[^"]*(")', url)
  html = swap(html, '(<meta property="og:url" content=")[^"]*(")', url)
  for (const kind of ['property="og', 'name="twitter']) {
    html = swap(html, `(<meta ${kind}:title" content=")[^"]*(")`, escape(title))
    html = swap(html, `(<meta ${kind}:description" content=")[^"]*(")`, escape(description))
  }
  await mkdir(path.join(dist, route), { recursive: true })
  await writeFile(path.join(dist, route, 'index.html'), html)
  console.log(`page   ${route}/`)
}

// any other address shows the site's own 404 page
await writeFile(
  path.join(dist, '404.html'),
  home
    .replace('</title>', '</title>\n    <meta name="robots" content="noindex" />')
    .replace(/\s*<link rel="canonical"[^>]*>/, ''),
)
console.log('page   404.html')

// @react-three/xr ships a headset emulator with demo rooms; it is switched off, so don't publish it
const unused = /^(emulate|living_room|music_room|office_large|office_small|meeting_room)-.*\.js$/
for (const file of await readdir(path.join(dist, 'assets'))) {
  if (!unused.test(file)) continue
  await rm(path.join(dist, 'assets', file))
  console.log(`pruned ${file}`)
}
