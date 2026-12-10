import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { readConsent, saveConsent, onConsentChange } from "~/lib/consent"

export function CookieBanner() {
  const [choice, setChoice] = useState<"loading" | "open" | "closed">("loading")

  useEffect(() => {
    const update = () => setChoice(readConsent() ? "closed" : "open")
    update()
    return onConsentChange(update)
  }, [])

  if (choice !== "open") return null

  return (
    <div className="fixed inset-x-0 bottom-24 z-50 px-3 md:bottom-4">
      <section
        role="region"
        aria-label="Informativa sull'uso dei cookie"
        className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xl shadow-foreground/10 sm:p-5"
      >
        <img
          src="/images/logo-meredil.png"
          alt="Meredil, impresa edile"
          className="h-16 w-auto sm:h-20"
        />
        <h2 className="mt-2 font-heading text-base font-semibold">
          Cookie e privacy
        </h2>
        <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
          Questo sito usa solo strumenti tecnici necessari al suo
          funzionamento. Non usiamo cookie di profilazione, statistiche di
          terze parti, mappe o video incorporati. Puoi accettare tutti i cookie
          oppure proseguire con i soli cookie necessari.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => saveConsent("all")}
            className={cn(buttonVariants({ variant: "default" }), "h-10 px-4")}
          >
            Accetta tutti
          </button>
          <button
            type="button"
            onClick={() => saveConsent("necessary")}
            className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}
          >
            Solo necessari
          </button>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline sm:ml-auto"
          >
            Cookie policy
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
