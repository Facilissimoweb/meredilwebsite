import { useState } from "react"
import { ArrowRight, Menu, MessageCircle, Phone } from "lucide-react"
import { cn } from "cn"
import { Logo } from "~/components/logo"
import { buttonVariants } from "~/components/ui/button"
import { Sheet, SheetContent, SheetTitle } from "~/components/ui/sheet"
import { Link, useRoute } from "~/lib/router"
import { nav, site } from "~/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const path = useRoute()

  return (
    <header className="sticky top-0 z-40 border-b border-primary/20 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Menu principale">
          {nav.map((item) => {
            const active =
              item.href === "/" ? path === "/" : path.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={site.phoneHref}
            className={cn(buttonVariants({ variant: "ghost" }), "h-9")}
          >
            <Phone aria-hidden="true" />
            {site.phoneLabel}
          </a>
          <Link
            href="/contatti"
            className={cn(buttonVariants({ variant: "default" }), "h-9")}
          >
            Preventivo gratuito
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Apri il menu"
          className={cn(
            buttonVariants({ variant: "outline", size: "icon" }),
            "size-10 md:hidden"
          )}
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-[88vw] max-w-sm gap-0 p-0"
        >
          <SheetTitle className="sr-only">Menu di navigazione</SheetTitle>
          <div className="border-b px-5 py-4">
            <Logo onNavigate={() => setOpen(false)} />
          </div>

          <nav className="flex flex-col px-5" aria-label="Menu mobile">
            {nav.map((item) => {
              const active =
                item.href === "/" ? path === "/" : path.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onNavigate={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-border/70 py-4 text-lg font-medium text-muted-foreground",
                    active && "text-primary"
                  )}
                >
                  {item.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-2 border-t p-5">
            <a
              href={site.phoneHref}
              className={cn(buttonVariants({ variant: "default" }), "h-12 w-full")}
            >
              <Phone aria-hidden="true" />
              Chiama ora
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 w-full"
              )}
            >
              <MessageCircle aria-hidden="true" />
              Scrivici su WhatsApp
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
