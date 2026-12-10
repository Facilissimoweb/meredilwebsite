import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { Logo } from "~/components/logo"
import { Link } from "~/lib/router"
import { nav, site } from "~/lib/site"

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/80 bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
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
            WhatsApp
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
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {site.name}. Tutti i diritti riservati.
          </span>
          <span>{site.vat}</span>
        </div>
      </div>
    </footer>
  )
}
