import { ArrowRight, Phone } from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { site } from "~/lib/site"

export function ComingSoonPage({ title }: { title: string }) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
        In preparazione
      </p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Stiamo scrivendo questa pagina. Nel frattempo puoi chiamarci o scriverci:
        rispondiamo entro 24 ore.
      </p>
      <div className="mt-7 flex flex-col gap-2 sm:flex-row">
        <a
          href={site.phoneHref}
          className={cn(buttonVariants({ variant: "default" }), "h-11 px-5")}
        >
          <Phone aria-hidden="true" />
          {site.phoneLabel}
        </a>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}
        >
          Torna alla home
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
