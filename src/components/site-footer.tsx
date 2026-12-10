import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { cn } from "cn"
import { Logo } from "~/components/logo"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { nav, site } from "~/lib/site"

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/80 bg-secondary/40">
      {/* CTA */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl bg-primary px-5 py-6 text-primary-foreground shadow-xl shadow-primary/20 sm:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 size-48 rounded-full bg-primary-foreground/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-lg">
              <p className="text-xs font-semibold tracking-[0.14em] text-primary-foreground/70 uppercase">
                Preventivo gratuito
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-balance sm:text-xl">
                Parliamo del tuo prossimo cantiere.
              </h2>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Sopralluogo e preventivo scritto.{" "}
                <strong className="font-semibold text-primary-foreground">
                  Nessun impegno.
                </strong>
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/contatti"
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "h-10 px-4 shadow-sm"
                )}
              >
                Richiedi un preventivo
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-primary-foreground/30 px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{site.shortPitch}</p>
          <p className="text-sm text-muted-foreground">
            Operiamo a {site.area}.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide uppercase">Contatti</h2>
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Phone aria-hidden="true" className="size-4" />
            {site.phoneLabel}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            WhatsApp {site.whatsappLabel}
          </a>
          <a
            href={site.whatsappAltHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            WhatsApp {site.whatsappAltLabel}
          </a>
          <a
            href={site.emailHref}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Mail aria-hidden="true" className="size-4" />
            {site.email}
          </a>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4" />
            {site.area}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide uppercase">Pagine</h2>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/eccellenza-certificata"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Eccellenza Certificata e Responsabilità
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Dati attività
          </h2>
          <dl className="flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card/80 text-sm shadow-sm">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <dt className="text-muted-foreground">Attività</dt>
              <dd className="font-medium">Impresa edile</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-3">
              <dt className="text-muted-foreground">Sede</dt>
              <dd className="text-right font-medium">{site.area}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {site.name}. Tutti i diritti riservati.
          </span>
          <span>
            {site.owner} · {site.vat}
          </span>
        </div>
      </div>
    </footer>
  )
}
