import { useEffect, useState } from "react"
import type { MouseEvent, ReactNode } from "react"

function currentPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/"
}

export function useRoute() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onChange = () => setPath(currentPath())
    window.addEventListener("popstate", onChange)
    return () => window.removeEventListener("popstate", onChange)
  }, [])

  return path
}

export function navigate(to: string) {
  if (to === currentPath()) {
    window.scrollTo({ top: 0 })
    return
  }
  window.history.pushState({}, "", to)
  window.dispatchEvent(new PopStateEvent("popstate"))
  window.scrollTo({ top: 0 })
}

export function Link({
  href,
  children,
  className,
  onNavigate,
}: {
  href: string
  children: ReactNode
  className?: string
  onNavigate?: () => void
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    navigate(href)
    onNavigate?.()
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
