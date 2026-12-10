import {
  ArrowRight,
  Check,
  HardHat,
  Landmark,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { cn } from "cn"
import { LogoWatermark, RoofDivider, TileGrid } from "~/components/brand"
import { Badge } from "~/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { buttonVariants } from "~/components/ui/button"
import { Link } from "~/lib/router"
import { projects, services, site, steps } from "~/lib/site"

const serviceIcons = [LayoutGrid, Landmark, HardHat]

const promises = [
  "Sopralluogo gratuito",
  "Preventivo scritto e dettagliato",
  "Un solo referente in cantiere",
  "Materiali scelti insieme",
]

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {/* Marchio del logo in grande, in sabbia: al centro e in basso (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto hidden aspect-[360/229] w-[min(960px,86vw)] translate-y-[44%] bg-[#f0e2d2] lg:block [mask-image:url('/images/logo-meredil-mark.png')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url('/images/logo-meredil-mark.png')] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-16 lg:pb-20">
          <div>
            <img
              src="/images/logo-meredil-mark.png"
              alt=""
              className="mb-5 h-16 w-auto sm:h-20"
              loading="eager"
            />
            <Badge variant="outline" className="gap-2 border-primary/30 bg-primary/5 text-primary">
              <MapPin aria-hidden="true" className="size-3" />
              Impresa edile · {site.area}
            </Badge>

            <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Edilizia, posa,
              <br className="hidden sm:block" /> restauro e costruzioni.
            </h1>

            <p className="mt-5 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
              {site.shortPitch}
            </p>

            <div className="mt-7 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/contatti"
                className={cn(buttonVariants({ variant: "default" }), "h-11 px-5")}
              >
                Richiedi un sopralluogo
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href={site.phoneHref}
                className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}
              >
                <Phone aria-hidden="true" />
                {site.phoneLabel}
              </a>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Risposta entro 24 ore. Nessun impegno.
            </p>
          </div>

          <div className="relative">
            {/* Marchio del logo in sabbia: sopra la foto, sul cellulare */}
            <div
              aria-hidden="true"
              className="mx-auto mb-7 aspect-[360/229] w-[60%] max-w-[230px] bg-[#ecd9c6] lg:hidden [mask-image:url('/images/logo-meredil-mark.png')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-image:url('/images/logo-meredil-mark.png')] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
            />
            <img
              src="/images/hero-restauro.jpg"
              alt="Facciata in sasso di una casa di campagna recuperata, con muratore al lavoro"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl shadow-foreground/10 ring-1 ring-foreground/10"
              loading="eager"
            />
            <div className="absolute bottom-3 left-3 rounded-lg bg-background/95 px-3 py-2 text-xs shadow-lg ring-1 ring-foreground/10 backdrop-blur">
              <span className="block font-medium">Cantiere concluso</span>
              <span className="text-muted-foreground">
                Recupero facciata · Appennino bolognese
              </span>
            </div>
          </div>
        </div>
      </section>

      <RoofDivider className="text-primary/30" />

      {/* Promesse */}
      <section className="relative overflow-hidden border-b border-border/60 bg-secondary/30">
        <TileGrid className="text-primary/[0.07]" />
        <ul className="relative mx-auto grid max-w-6xl gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {promises.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm">
              <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Aree operative */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Cosa facciamo
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Tre aree, un unico modo di lavorare.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Dalla posa di un pavimento al recupero di un casolare.{" "}
            <strong className="font-semibold text-foreground">
              Seguiamo il lavoro dall'inizio alla fine
            </strong>
            , con la stessa cura.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index]
            return (
              <Card key={service.slug} className="ring-border shadow-sm">
                <CardHeader>
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <CardTitle className="mt-3 text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-end gap-3">
                  <Link
                    href="/servizi"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Dettagli del servizio
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Metodo */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                Il metodo Meredil
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Prima capiamo, poi costruiamo.
              </h2>
              <p className="mt-3 text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  Un preventivo chiaro vale più di cento promesse.
                </strong>{" "}
                Per questo ogni cantiere parte da un sopralluogo vero.
              </p>
            </div>

            <ol className="flex flex-col gap-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="mt-0.5 font-heading text-sm tabular-nums text-primary">
                    0{index + 1}
                  </span>
                  <div className="border-l border-border pl-4">
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Cantieri */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              Cantiere Meredil
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Ultimi lavori.
            </h2>
          </div>
          <Link
            href="/lavori"
            className={cn(buttonVariants({ variant: "outline" }), "h-9")}
          >
            Vedi tutti i lavori
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <Link key={project.slug} href="/lavori" className="group">
              <Card className="h-full gap-3 ring-border transition-shadow group-hover:shadow-md">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                  <Badge className="absolute top-3 left-3 bg-background/95 text-foreground ring-1 ring-foreground/10">
                    {project.category}
                  </Badge>
                </div>
                <CardContent className="flex flex-col gap-1">
                  <CardTitle>{project.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {project.place} · {project.year}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA finale */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-10 text-primary-foreground shadow-xl shadow-primary/20 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-primary-foreground/10 blur-3xl"
          />
          <TileGrid className="text-primary-foreground/10" />
          <LogoWatermark className="-bottom-8 right-2 h-28 sm:h-36" />
          <RoofDivider className="relative -mt-2 mb-4 text-primary-foreground/30" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Hai un cantiere da aprire?
              </h2>
              <p className="mt-2 text-sm text-primary-foreground/80 sm:text-base">
                Raccontaci cosa devi fare.{" "}
                <strong className="font-semibold text-primary-foreground">
                  Ti diciamo se possiamo aiutarti e quanto costa
                </strong>
                , senza giri di parole.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/contatti"
                className={cn(buttonVariants({ variant: "secondary" }), "h-11 px-5")}
              >
                Richiedi un preventivo
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-primary-foreground/30 px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Timbro */}
      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-dashed border-primary/30 bg-primary/[0.03] px-4 py-3 text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">
          <img
            src="/images/logo-meredil-mark.png"
            alt=""
            className="h-7 w-auto"
            loading="lazy"
          />
          <span className="font-semibold text-foreground">
            Impresa edile Meredil
          </span>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <span>{site.area}</span>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <span>{site.vat}</span>
        </div>
      </div>
    </>
  )
}
