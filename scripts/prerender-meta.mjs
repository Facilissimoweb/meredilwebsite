// Scrive un file HTML per ogni pagina, con titolo e descrizione già nel codice,
// così WhatsApp e Facebook mostrano l'anteprima giusta senza eseguire JavaScript.
// Vercel serve il file statico prima della regola SPA in vercel.json.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const dist = join(root, "dist")

const meta = JSON.parse(
  await readFile(join(root, "src/lib/page-meta.json"), "utf8")
)

// Dominio pubblico del sito. È fisso: og:image e og:url devono essere
// assoluti anche quando il build non gira su Vercel. SITE_URL serve solo
// per provare un altro dominio (per esempio in locale).
const siteUrl = (process.env.SITE_URL || "https://meredil.com").replace(
  /\/$/,
  ""
)

// Immagine di anteprima: 1200x630, JPG, il logo su fondo scuro.
const ogImage = `${siteUrl}/images/og-meredil.jpg`

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

function setMeta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`
  const pattern = new RegExp(`<meta[^>]*${attribute}="${key}"[^>]*>`)
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  // Tag assente: lo aggiungo prima della chiusura della testa.
  return html.replace("</head>", `    ${tag}\n  </head>`)
}

function renderHtml(template, path) {
  const page = meta[path] ?? meta["*"]
  const url = `${siteUrl}${path === "/" ? "/" : path}`

  let html = template
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(page.title)}</title>`
  )
  html = setMeta(html, "name", "description", page.description)
  html = setMeta(html, "property", "og:title", page.title)
  html = setMeta(html, "property", "og:description", page.description)
  html = setMeta(html, "property", "og:url", url)
  html = setMeta(html, "property", "og:image", ogImage)
  html = setMeta(html, "property", "og:image:type", "image/jpeg")
  html = setMeta(html, "property", "og:image:width", "1200")
  html = setMeta(html, "property", "og:image:height", "630")
  html = setMeta(html, "name", "twitter:image", ogImage)
  html = setMeta(html, "name", "twitter:title", page.title)
  html = setMeta(html, "name", "twitter:description", page.description)
  return html
}

const template = await readFile(join(dist, "index.html"), "utf8")

let count = 0
for (const path of Object.keys(meta)) {
  if (path === "*") continue
  const html = renderHtml(template, path)
  // Con cleanUrls di Vercel, /servizi serve servizi.html.
  const target =
    path === "/"
      ? join(dist, "index.html")
      : join(dist, `${path.replace(/^\//, "")}.html`)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
  count += 1
}

console.log(`prerender-meta: ${count} pagine scritte`)
