// Scelta cookie salvata sul dispositivo. Nessun cookie di terze parti.

const STORAGE_KEY = "meredil-cookie-consent"
const EVENT = "meredil:cookie-consent"

export type ConsentChoice = "all" | "necessary"

export function readConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const choice = raw ? JSON.parse(raw).choice : null
    return choice === "all" || choice === "necessary" ? choice : null
  } catch {
    return null
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ choice, date: new Date().toISOString() })
    )
  } catch {
    // Archivio non disponibile: la scelta vale solo per questa visita.
  }
  notify()
}

// Cancella la scelta e riapre il banner, per cambiare idea in seguito.
export function resetConsent() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nulla da cancellare.
  }
  notify()
}

export function onConsentChange(handler: () => void) {
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}

function notify() {
  window.dispatchEvent(new Event(EVENT))
}
