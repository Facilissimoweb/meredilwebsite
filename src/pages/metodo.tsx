import { ArrowRight, ShieldCheck } from "lucide-react"
import { cn } from "cn"
import { RoofDivider } from "~/components/brand"
import { Badge } from "~/components/ui/badge"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { principles, site } from "~/lib/site"

export function MetodoPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16">
          <Badge
            variant="outline"
            className="gap-2 border-primary/30 bg-primary/5 text-primary"
          >
            <ShieldCheck aria-hidden="true" className="size-3" />
            Il Metodo Meredil
          </Badge>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Eccellenza Certificata e Responsabilità
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            In un settore complesso come l'edilizia, la differenza la fa chi
            conosce le regole e le applica a vantaggio del cliente.{" "}
            <strong className="font-semibold text-foreground">
              Il nostro metodo si fonda su tre pilastri
            </strong>{" "}
            che trasformano il cantiere da fonte di stress a processo fluido e
            trasparente.
          </p>
        </div>
      </section>

      <RoofDivider className="text-primary/30" />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ol className="flex flex-col">
          {principles.map((principle, index) => (
            <li
              key={principle.slug}
              id={principle.slug}
              className="border-t border-border/70 py-10 first:border-t-0 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="font-heading text-3xl font-bold tabular-nums text-primary/40 sm:text-4xl"
                >
                  0{index + 1}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                    {principle.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-muted-foreground">
                    {principle.intro}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:ml-16">
                {principle.points.map((point) => (
                  <div
                    key={point.label}
                    className="rounded-xl border border-border/80 bg-card/70 p-4 shadow-sm"
                  >
                    <dt className="text-sm font-semibold">{point.label}</dt>
                    <dd className="mt-1.5 text-sm text-pretty text-muted-foreground">
                      {point.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border/80 bg-secondary/40 px-6 py-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-muted-foreground">
            Operiamo a {site.area}, rispettando le normative regionali e le
            peculiarità del territorio.{" "}
            <strong className="font-semibold text-foreground">
              Il metodo si applica a ogni cantiere, grande o piccolo.
            </strong>
          </p>
          <Link
            href="/contatti"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-10 shrink-0 px-4"
            )}
          >
            Parliamo del tuo cantiere
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
