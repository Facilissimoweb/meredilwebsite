import { useEffect, useState } from "react"
import { ArrowRight, Check, Phone } from "lucide-react"
import { cn } from "cn"
import { RoofDivider } from "~/components/brand"
import { Badge } from "~/components/ui/badge"
import { buttonVariants } from "~/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "~/components/ui/tabs"
import { Link } from "~/lib/router"
import { services, site, steps } from "~/lib/site"

export function ServiziPage() {
  const [area, setArea] = useState(() => {
    const hash = window.location.hash.replace(/^#/, "")
    return services.some((service) => service.slug === hash)
      ? hash
      : services[0].slug
  })

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "")
      if (services.some((service) => service.slug === hash)) setArea(hash)
    }
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  function selectArea(slug: string) {
    setArea(slug)
    window.history.replaceState({}, "", `#${slug}`)
  }

  return (
    <>
      <section>
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Servizi Meredil
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Cosa facciamo, nel dettaglio.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            Quattro aree di lavoro, dai pavimenti alle nuove costruzioni.{" "}
            <strong className="font-semibold text-foreground">
              Scegli l'area che ti interessa
            </strong>{" "}
            per vedere materiali, lavorazioni e come operiamo.
          </p>
        </div>
      </section>

      <RoofDivider className="text-primary/30" />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Tabs value={area} onValueChange={selectArea}>
          <TabsList
            aria-label="Aree di lavoro"
            className="grid h-auto w-full grid-cols-2 items-stretch gap-1 p-1 group-data-horizontal/tabs:h-auto sm:flex sm:h-8 sm:w-fit sm:group-data-horizontal/tabs:h-8"
          >
            {services.map((service) => (
              <TabsTrigger
                key={service.slug}
                value={service.slug}
                className="h-auto min-h-9 px-1.5 py-2 text-center text-[0.7rem] leading-tight whitespace-normal sm:h-[calc(100%-1px)] sm:min-h-0 sm:flex-none sm:px-4 sm:text-sm sm:whitespace-nowrap"
              >
                {service.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service, index) => (
            <TabsContent
              key={service.slug}
              value={service.slug}
              className="mt-8 outline-none"
            >
              <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                <div>
                  <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">
                    Area 0{index + 1}
                  </Badge>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-lg text-primary">{service.subtitle}</p>
                  <p className="mt-4 text-pretty text-muted-foreground">
                    {service.description}
                  </p>

                  <h3 className="mt-7 text-xs font-semibold tracking-[0.14em] uppercase">
                    In breve
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-primary"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-2 sm:flex-row">
                    <Link
                      href="/contatti"
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-11 px-5"
                      )}
                    >
                      Richiedi un preventivo
                      <ArrowRight aria-hidden="true" />
                    </Link>
                    <a
                      href={site.phoneHref}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-11 px-5"
                      )}
                    >
                      <Phone aria-hidden="true" />
                      {site.phoneLabel}
                    </a>
                  </div>
                </div>

                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-xl shadow-foreground/10 ring-1 ring-foreground/10"
                  loading="lazy"
                />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ogni lavoro parte da qui.
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-l border-border pl-4">
                <span className="font-heading text-sm tabular-nums text-primary">
                  0{index + 1}
                </span>
                <h3 className="mt-1 font-medium">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl bg-primary px-6 py-8 text-primary-foreground shadow-xl shadow-primary/20 sm:flex-row sm:items-center sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-primary-foreground/10 blur-3xl"
          />
          <div className="relative">
            <h2 className="text-xl font-semibold text-balance sm:text-2xl">
              Non sai in quale area rientra il tuo lavoro?
            </h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              Descrivicelo.{" "}
              <strong className="font-semibold text-primary-foreground">
                Ti diciamo noi come procedere.
              </strong>
            </p>
          </div>
          <Link
            href="/contatti"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "h-11 shrink-0 px-5"
            )}
          >
            Parla con noi
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
