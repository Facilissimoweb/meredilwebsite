// Titolo e descrizione per ogni pagina: li usano la scheda del browser e
// l'anteprima del link condiviso. I dati stanno in page-meta.json perché li
// legge anche lo script di build (scripts/prerender-meta.mjs).
import meta from "./page-meta.json"

export type PageMeta = {
  title: string
  description: string
}

const pages: Record<string, PageMeta> = meta
const fallback = pages["*"]

export function getPageMeta(path: string): PageMeta {
  return pages[path] ?? fallback
}

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  )
  if (!tag) {
    tag = document.createElement("meta")
    tag.setAttribute(attribute, key)
    document.head.append(tag)
  }
  tag.setAttribute("content", content)
}

export function applyPageMeta(path: string) {
  const page = getPageMeta(path)
  const pagePath = path === "/" ? "/" : path
  const url =
    typeof window === "undefined"
      ? pagePath
      : new URL(pagePath, window.location.origin).toString()

  document.title = page.title
  setMetaTag("name", "description", page.description)
  setMetaTag("property", "og:title", page.title)
  setMetaTag("property", "og:description", page.description)
  setMetaTag("property", "og:url", url)
  setMetaTag("name", "twitter:title", page.title)
  setMetaTag("name", "twitter:description", page.description)
}
