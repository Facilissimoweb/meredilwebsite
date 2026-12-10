import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Globe,
  Mail,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react"
import { cn } from "cn"
import { Badge } from "~/components/ui/badge"
import { buttonVariants } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Link } from "~/lib/router"
import { site } from "~/lib/site"

const updated = "10 dicembre 2026"

const siteOverview = [
  "Sito vetrina professionale per l'impresa edile Meredil (Treia, Marche).",
  "Pagine: Home, Servizi, Lavori/cantieri, Chi siamo, Contatti, Metodo (Eccellenza certificata), Privacy e cookie policy.",
  "Tre aree di servizio presentate in dettaglio: Pavimenti e rivestimenti, Restauro vecchi edifici, Nuove costruzioni.",
  "Galleria dei cantieri realizzati con foto, categoria, luogo e anno.",
  "Modulo/CTA per richiesta sopralluogo e preventivo; contatti telefono e WhatsApp.",
  "Banner cookie GDPR, privacy policy dedicata, design responsive (mobile e desktop).",
  "Marchio e identità visiva Meredil integrati (logo, colori, tipografia).",
  "Prestazioni ottimizzate: immagini ottimizzate, caricamento veloce, accessibilità base.",
]

const scopeIncluded = [
  "Progettazione e sviluppo del sito su misura (React + Vite), già realizzato.",
  "Responsive per smartphone, tablet e desktop.",
  "Ottimizzazione tecnica di base (velocità, immagini, metadati).",
  "Integrazione contatti, WhatsApp e richiesta preventivo.",
  "Pagina privacy e cookie policy GDPR.",
  "Pubblicazione su dominio definitivo meredil.com.",
  "Casella email info@meredil.com configurata e consegnata.",
  "Handover completo per la gestione autonoma del sito (vedi sezione dedicata).",
]

const blogScope = [
  "Sezione Blog integrata nel sito, con archivio articoli e singolo articolo.",
  "Categoria e tag per organizzare i contenuti.",
  "Editor semplice per scrivere e pubblicare articoli senza toccare il codice.",
  "Immagini in evidenza, data, autore e tempo di lettura.",
  "Condivisione sui social (link e anteprime).",
  "Ottimizzazione SEO di ogni articolo (titolo, descrizione, URL leggibili).",
  "5 articoli iniziali di esempio (a scelta del cliente).",
]

const seoAiScope = [
  "Ottimizzazione on-page: titoli, descrizioni, intestazioni, URL puliti.",
  "Dati strutturati (schema.org) per l'attività locale.",
  "Sitemap XML e file robots.txt.",
  "Registrazione e verifica su Google Search Console e Bing Webmaster Tools.",
  "Ottimizzazione per i principali motori di ricerca (Google, Bing e altri).",
  "Ottimizzazione per l'AI: contenuti chiari e citabili, dati strutturati, FAQ, per comparire nelle risposte di Google AI Overviews, ChatGPT, Perplexity e simili.",
  "Nota: il posizionamento organico dipende da contenuti, concorrenza e tempo; i risultati non sono garantiti.",
]

const timeline = [
  { phase: "Fase 1 — Consegna sito attuale", detail: "Sito pubblicato su meredil.com, test e messa online.", when: "Settimana 1" },
  { phase: "Fase 2 — Blog", detail: "Integrazione sezione blog, editor e 5 articoli iniziali.", when: "Settimane 2–3" },
  { phase: "Fase 3 — SEO e motori di ricerca", detail: "Ottimizzazione on-page, sitemap, Search Console e Bing.", when: "Settimane 3–4" },
  { phase: "Fase 4 — Ottimizzazione AI", detail: "Dati strutturati, FAQ, contenuti citabili.", when: "Settimana 4–5" },
  { phase: "Fase 5 — Handover", detail: "Formazione, documentazione, consegna credenziali.", when: "Settimana 5" },
]

const priceRows = [
  { item: "Sito web vetrina (già realizzato)", amount: "1.600 €" },
  { item: "Sezione Blog (integrazione + 5 articoli)", amount: "600 €" },
  { item: "SEO e motori di ricerca (Google, Bing, altri)", amount: "500 €" },
  { item: "Ottimizzazione per AI (AI Overviews, ChatGPT, Perplexity)", amount: "300 €" },
  { item: "Dominio meredil.com + casella info@meredil.com (configurazione)", amount: "150 €" },
  { item: "Handover e formazione gestione autonoma (1 sessione + guida)", amount: "250 €" },
]

const paymentPlan = [
  "40% all'ordine (avvio lavori).",
  "30% a metà lavori (dopo integrazione blog).",
  "30% alla consegna finale (sito online e handover completato).",
  "Pagamento tramite bonifico bancario. IVA esclusa (se applicabile).",
]

const handover = [
  "Accesso al pannello di gestione (CMS) con credenziali personali.",
  "Guida scritta passo-passo per aggiornare testi, immagini e articoli.",
  "1 sessione di formazione (online o in presenza) di circa 90 minuti.",
  "Documentazione tecnica base (dominio, email, hosting).",
  "Supporto gratuito per 30 giorni dopo la consegna.",
  "Dopo i 30 giorni: manutenzione e assistenza su richiesta (preventivo a parte).",
]

export function PropostaPage() {
  const total = "3.400 €"

  return (
    <>
      {/* Intestazione */}
      <section className="mx-auto max-w-4xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        <Badge
          variant="outline"
          className="gap-2 border-primary/30 bg-primary/5 text-primary"
        >
          <Sparkles aria-hidden="true" className="size-3" />
          Proposta di vendita
        </Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Sito web Meredil — proposta per Cri
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">
          Proposta commerciale per la realizzazione e la consegna del sito web
          dell'impresa edile Meredil, con dominio definitivo{" "}
          <strong className="font-semibold text-foreground">meredil.com</strong>{" "}
          e casella email{" "}
          <strong className="font-semibold text-foreground">
            info@meredil.com
          </strong>
          .
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>Data: {updated}</span>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <span>Cliente: Cri</span>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <span>Fornitore: Meredil (impresa edile)</span>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Questa è una bozza di proposta: prezzi e condizioni sono indicativi e
          possono essere adattati su richiesta.
        </p>
      </section>

      {/* Sito in sintesi */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Globe aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Il sito in sintesi (a volo d'angelo)
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Panoramica rapida di ciò che il sito Meredil offre oggi.
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {siteOverview.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Cosa è incluso */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Cosa è incluso nel prezzo
        </h2>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {scopeIncluded.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Blog */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Implementazione del blog
          </h2>
          <p className="mt-2 text-muted-foreground">
            Il blog è parte integrante del progetto e permette di pubblicare
            articoli, novità e casi di lavoro.
          </p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {blogScope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SEO e AI */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Search aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            SEO, motori di ricerca e AI (fase successiva)
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Implementazione futura per comparire su Google, Bing e gli altri
          principali motori di ricerca, e per essere citati dalle AI.
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {seoAiScope.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Tempistica */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Clock aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Tempistica di consegna
            </h2>
          </div>
          <p className="mt-2 text-muted-foreground">
            Consegna prevista entro 5 settimane dal via, salvo accordi
            diversi.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
                <tr>
                  <th className="px-3 py-2 font-semibold">Fase</th>
                  <th className="px-3 py-2 font-semibold">Dettaglio</th>
                  <th className="px-3 py-2 font-semibold">Quando</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {timeline.map((row) => (
                  <tr key={row.phase}>
                    <td className="px-3 py-2 font-medium">{row.phase}</td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.detail}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.when}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Prezzo */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Rocket aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Prezzo (bozza)
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Bozza di prezzo indicativa. Include tutto quanto descritto sopra,
          compresa l'implementazione del blog.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-3 py-2 font-semibold">Voce</th>
                <th className="px-3 py-2 font-semibold text-right">Importo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {priceRows.map((row) => (
                <tr key={row.item}>
                  <td className="px-3 py-2">{row.item}</td>
                  <td className="px-3 py-2 text-right tabular-nums">
                    {row.amount}
                  </td>
                </tr>
              ))}
              <tr className="bg-secondary/40">
                <td className="px-3 py-2 font-semibold">Totale (bozza)</td>
                <td className="px-3 py-2 text-right font-semibold tabular-nums">
                  {total}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Prezzi in euro, IVA esclusa. Costi di rinnovo annuali del dominio e
          dell'hosting (circa 80–150 €/anno) a carico del cliente dal secondo
          anno.
        </p>
      </section>

      {/* Dilazione pagamento */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <CreditCard aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Dilazione del pagamento
            </h2>
          </div>
          <ul className="mt-5 flex flex-col gap-2.5">
            {paymentPlan.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dominio e posta */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Mail aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Dominio finale e casella email
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Card className="ring-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Dominio</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">
                meredil.com
              </strong>{" "}
              registrato e configurato, con redirect e certificato HTTPS.
            </CardContent>
          </Card>
          <Card className="ring-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Casella email</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">
                info@meredil.com
              </strong>{" "}
              configurata e consegnata con credenziali.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Handover / gestione autonoma */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Gestione del sito da parte del cliente
          </h2>
          <p className="mt-2 text-muted-foreground">
            Il cliente gestirà il sito in autonomia: il prezzo include tutto il
            necessario per farlo senza dipendere da terzi.
          </p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {handover.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Note */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Note e condizioni
        </h2>
        <ul className="mt-5 flex flex-col gap-2.5 text-sm text-muted-foreground">
          <li className="list-disc pl-5">
            I contenuti testuali e le foto dei cantieri sono forniti dal cliente.
          </li>
          <li className="list-disc pl-5">
            Modifiche sostanziali al progetto dopo l'approvazione possono
            comportare costi aggiuntivi.
          </li>
          <li className="list-disc pl-5">
            Il posizionamento SEO non è garantito: dipende da contenuti,
            concorrenza e tempo.
          </li>
          <li className="list-disc pl-5">
            La proposta è valida 30 giorni dalla data di emissione.
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border/80 bg-secondary/40 px-6 py-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-muted-foreground">
            Per confermare o adattare la proposta, contattaci.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={site.emailHref}
              className={cn(buttonVariants({ variant: "default" }), "h-10 px-4")}
            >
              <Mail aria-hidden="true" />
              {site.email}
            </a>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}
            >
              Torna alla home
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}