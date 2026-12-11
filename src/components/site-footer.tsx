import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { cn } from "cn"
import { LogoWatermark, RoofDivider, TileGrid } from "~/components/brand"
import { Logo } from "~/components/logo"
import { ShareButtons } from "~/components/share-buttons"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { nav, site } from "~/lib/site"

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-brand-ink md:mt-20">
      <RoofDivider className="text-primary/25" />

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 text-brand-ink-foreground sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex flex-col gap-3 border-b border-brand-ink-foreground/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-fit rounded-2xl bg-white p-3 shadow-sm">
            <Logo variant="full" />
          </div>
          <p className="flex items-center gap-1.5 text-sm text-brand-ink-foreground/70">
            <MapPin aria-hidden="true" className="size-4" />
            Impresa edile · {site.area}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3 lg:gap-x-10">
          {/* Contatti */}
          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              Contatti
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2 text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
              >
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                {site.phoneLabel}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
              >
                <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
                WhatsApp {site.whatsappLabel}
              </a>
              <a
                href={site.whatsappAltHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
              >
                <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
                WhatsApp {site.whatsappAltLabel}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-2 text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {site.email}
              </a>
            </div>
          </div>

          {/* Pagine */}
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              Pagine
            </h2>
            <nav className="flex flex-col gap-2.5" aria-label="Pagine del sito">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/eccellenza-certificata"
                className="text-sm text-brand-ink-foreground/70 hover:text-brand-ink-foreground"
              >
                Eccellenza Certificata e Responsabilità
              </Link>
              <Link
                href="/proposta"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
              >
                Proposta di vendita
                <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-primary uppercase">
                  bozza
                </span>
              </Link>
            </nav>
          </div>

          {/* Dati attività */}
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              Dati attività
            </h2>
            <dl className="flex flex-col gap-3">
              <div>
                <dt className="text-xs tracking-wide text-brand-ink-foreground/60 uppercase">
                  Attività
                </dt>
                <dd className="text-sm font-medium text-brand-ink-foreground">
                  Impresa edile
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-brand-ink-foreground/60 uppercase">
                  Sede
                </dt>
                <dd className="text-sm font-medium text-brand-ink-foreground">
                  {site.area}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Condividi */}
        <div className="mt-8 flex flex-col gap-4 border-t border-brand-ink-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              Condividi questa pagina
            </h2>
            <p className="mt-1 text-sm text-brand-ink-foreground/70">
              Passa il link a chi cerca un'impresa edile.
            </p>
          </div>
          <ShareButtons title={`${site.name} · ${site.tagline}`} />
        </div>

        {/* CTA */}
        <div className="mt-10">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-5 py-6 text-primary-foreground shadow-xl shadow-brand-ink/30 sm:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 size-48 rounded-full bg-primary-foreground/15 blur-3xl"
            />
            <TileGrid className="text-primary-foreground/10" />
            <LogoWatermark className="-bottom-6 right-3 h-24 sm:h-28" />
            <RoofDivider className="relative -mt-1 mb-2 text-primary-foreground/30" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-lg">
                <p className="text-xs font-semibold tracking-[0.14em] text-primary-foreground/80 uppercase">
                  Preventivo gratuito
                </p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-balance sm:text-xl">
                  Parliamo del tuo prossimo cantiere.
                </h2>
                <p className="mt-1 text-sm text-primary-foreground/90">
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
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-primary-foreground/40 px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/15"
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  WhatsApp
                </a>
              </div>
            </div>
            <p className="relative mt-4 text-xs text-primary-foreground/70">
              inoltre sito ideato creato e gestito da{" "}
              <a
                href="https://mtrdesign.me"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-primary-foreground hover:underline"
              >
                mtrdesign.me
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-brand-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-5 text-center text-xs text-brand-ink-foreground/70 sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <span>
            © {new Date().getFullYear()} {site.name}. Tutti i diritti riservati.
          </span>
          <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>
              {site.owner} · {site.vat}
            </span>
            <span aria-hidden="true">·</span>
            <Link
              href="/privacy"
              className="underline-offset-4 hover:text-brand-ink-foreground hover:underline"
            >
              Privacy e cookie
            </Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
