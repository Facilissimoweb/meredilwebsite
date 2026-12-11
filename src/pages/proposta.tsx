import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Euro,
  Globe,
  Mail,
  MessageCircle,
  Rocket,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react"
import { cn } from "cn"
import { Badge } from "~/components/ui/badge"
import { buttonVariants } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Link } from "~/lib/router"
import { site } from "~/lib/site"

const updated = "11 dicembre 2026"

const siteOverview = [
  "Sito vetrina professionale per l'impresa edile Meredil (Treia, Marche).",
  "Pagine: Home, Servizi, Lavori/cantieri, Chi siamo, Contatti, Metodo (Eccellenza certificata), Privacy e cookie policy.",
  "Quattro aree di servizio presentate in dettaglio: Pavimenti e rivestimenti, Restauro vecchi edifici, Risanamento murario e tinteggiatura, Nuove costruzioni.",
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
  "Chat conversazionale con assistente AI, aggiornata di fase in fase.",
  "Pagina privacy e cookie policy GDPR.",
  "Pubblicazione su dominio definitivo meredil.com.",
  "Casella email info@meredil.com configurata e consegnata.",
  "Gestione del sito a mio carico per il primo anno, incluso nel prezzo.",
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

const chatScope = [
  "Valore della realizzazione: 600 € (finestra di chat, funzione server, istruzioni e regole di risposta). Incluso nel totale.",
  "Costo a token per l'uso: circa 1,3 € ogni 1.000 conversazioni. Lo copro io fino a 5.000 conversazioni al mese, circa 6,5 € al mese.",
  "Se il traffico cresce oltre questa soglia, il budget per l'AI passa al cliente: si paga solo il consumo reale, pochi euro al mese.",
  "Il budget serve a tenere la chat veloce e sempre attiva quando le richieste aumentano.",
  "Aggiornamento dell'offerta di vendita di fase in fase: a mio carico nel primo anno.",
  "La chat non inventa prezzi: spiega cosa influisce sul costo e invita al sopralluogo.",
  "Se il servizio AI non risponde, la chat lo dice e mostra telefono e WhatsApp.",
]

const timeline = [
  { phase: "Fase 1 — Sito online", detail: "Sito pubblicato su meredil.com, dominio, email, test e messa online.", when: "Settimana 1" },
  { phase: "Fase 2 — Blog", detail: "Integrazione sezione blog, editor e 5 articoli iniziali.", when: "Settimane 2–3" },
  { phase: "Fase 3 — SEO e motori di ricerca", detail: "Ottimizzazione on-page, sitemap, Search Console e Bing.", when: "Settimane 3–4" },
  { phase: "Fase 4 — Ottimizzazione AI", detail: "Dati strutturati, FAQ, contenuti citabili.", when: "Settimane 4–5" },
  { phase: "Fase 5 — Gestione e crescita", detail: "Aggiornamenti, nuovi articoli e nuovi cantieri. Primo anno incluso nel prezzo.", when: "Dal mese 1, in continuo" },
]

type PriceRow = {
  item: string
  note?: string
  previous: string
  current: string
  status?: string
}

const priceRows: PriceRow[] = [
  {
    item: "Sito web vetrina (già realizzato)",
    note: "Struttura a menù composta da 5 pagine principali (Home, Chi siamo, Servizi, Lavori, Contatti) + sezione Blog.",
    previous: "1.600 €",
    current: "700 €",
    status: "Tariffa amichevole concordata",
  },
  {
    item: "Sezione Blog (integrazione + 5 articoli)",
    previous: "600 €",
    current: "Incluso",
  },
  {
    item: "SEO e motori di ricerca (Google, Bing, altri)",
    previous: "500 €",
    current: "Incluso",
  },
  {
    item: "Ottimizzazione per AI (AI Overviews, ChatGPT, Perplexity)",
    previous: "300 €",
    current: "Incluso",
  },
  {
    item: "Chat conversazionale con assistente AI (già realizzata)",
    note: "Aggiornata di fase in fase con l'offerta di vendita Meredil.",
    previous: "600 €",
    current: "Incluso",
  },
  {
    item: "Costo a token della chat (uso dell'AI)",
    note: "Circa 1,3 € ogni 1.000 conversazioni. Coperto da me fino a 5.000 conversazioni al mese, circa 6,5 € al mese.",
    previous: "Incluso senza limite",
    current: "Incluso fino a 5.000/mese",
    status: "Oltre quella soglia il budget è a carico del cliente",
  },
  {
    item: "Dominio meredil.com + casella info@meredil.com (configurazione)",
    note: "A carico del cliente (incluse tutte le configurazioni tecniche).",
    previous: "150 €",
    current: "50 €",
  },
  {
    item: "Handover e formazione gestione autonoma (1 sessione + guida)",
    previous: "250 €",
    current: "Incluso",
    status: "Primo anno incluso — gestione diretta a mio carico tramite abbonamento",
  },
]

const paymentPlan = [
  "Totale una tantum di 750 € (700 € sito + 50 € dominio e casella email).",
  "Modalità e tempi di pagamento da concordare alla conferma.",
  "Pagamento tramite bonifico bancario. IVA esclusa (se applicabile).",
  "Primo anno di gestione incluso nel prezzo; dal secondo anno abbonamento.",
]

const handover = [
  "Primo anno di gestione incluso nel prezzo: nessun costo aggiuntivo.",
  "Aggiornamenti di testi, immagini e articoli a mio carico.",
  "Aggiornamenti tecnici, backup e sicurezza a mio carico.",
  "Pubblicazione dei nuovi cantieri e degli articoli del blog a mio carico.",
  "Il cliente invia solo il materiale: foto, testi e richieste.",
  "Dal secondo anno: abbonamento per la gestione e la crescita continua.",
]

const growthPlan = [
  {
    period: "Mese 1",
    work: "Sito online (5 pagine + blog), SEO tecnico, sitemap, Search Console e Bing.",
    goal: "Il sito è visibile e viene indicizzato.",
  },
  {
    period: "Mesi 2–3",
    work: "4–8 articoli sul blog, ottimizzazione delle pagine servizio, foto dei nuovi cantieri.",
    goal: "Prime comparse su Google e prime visite.",
  },
  {
    period: "Mesi 4–6",
    work: "Contenuti locali (Treia, Macerata, Marche), FAQ, schede servizio, invito alle recensioni.",
    goal: "Prime richieste di preventivo dal sito.",
  },
  {
    period: "Mesi 7–12",
    work: "Aggiornamenti continui, nuovi lavori pubblicati, articoli ogni mese.",
    goal: "1–3 richieste al mese (stima).",
  },
  {
    period: "Dal secondo anno",
    work: "Abbonamento: gestione tecnica, aggiornamenti e crescita continua.",
    goal: "Più pagine posizionate e contatti costanti.",
  },
]

const roiRows = [
  {
    scenario: "Intervento piccolo (bagno, pavimenti)",
    value: "8.000 €",
    margin: "1.200 €",
    jobs: "1 lavoro",
  },
  {
    scenario: "Ristrutturazione di un appartamento",
    value: "35.000 €",
    margin: "5.250 €",
    jobs: "1 lavoro",
  },
  {
    scenario: "Restauro o nuova costruzione",
    value: "90.000 €",
    margin: "13.500 €",
    jobs: "1 lavoro",
  },
]

export function PropostaPage() {
  const totalPrevious = "3.400 €"
  const total = "750 €"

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
          Proposta aggiornata con i valori concordati. La tabella dei prezzi
          mostra i valori della bozza iniziale e i valori attuali.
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
            SEO, motori di ricerca e AI (incluso)
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Incluso nel prezzo: il sito nasce già ottimizzato per Google, Bing e
          gli altri motori di ricerca, e per essere citato dalle AI. Non è una
          fase separata da pagare a parte.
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

      {/* Chat conversazionale */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <MessageCircle aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Chat conversazionale (inclusa)
          </h2>
        </div>
                  <p className="mt-2 text-muted-foreground">
            Il sito ha un assistente in chat che risponde su servizi, tempi e
            preventivi. Lo aggiorno io di fase in fase con l'offerta di vendita
            Meredil: nuovi servizi, nuovi cantieri, nuove regole. La
            realizzazione e il primo uso sono inclusi nel totale. Se il traffico
            cresce molto, il budget per l'AI passa al cliente: paga solo il
            consumo reale.
          </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {chatScope.map((item) => (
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
            Blog, SEO e ottimizzazione AI sono inclusi: le prime quattro fasi
            sono previste entro 5 settimane dal via, salvo accordi diversi. La
            gestione continua parte dal primo mese.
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
            Prezzo
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Confronto tra i valori della bozza iniziale e i valori aggiornati.
          Include tutto quanto descritto sopra: blog, SEO, ottimizzazione AI e
          formazione.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-3 py-2 font-semibold">Voce</th>
                <th className="px-3 py-2 font-semibold text-right">
                  Valore bozza
                </th>
                <th className="px-3 py-2 font-semibold">
                  Stato / Aggiornamento
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {priceRows.map((row) => (
                <tr key={row.item} className="align-top">
                  <td className="px-3 py-2">
                    <span className="font-medium">{row.item}</span>
                    {row.note ? (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {row.note}
                      </span>
                    ) : null}
                  </td>
                  <td className="px-3 py-2 text-right text-muted-foreground tabular-nums line-through">
                    {row.previous}
                  </td>
                  <td className="px-3 py-2">
                    <span className="font-semibold tabular-nums">
                      {row.current}
                    </span>
                    {row.status ? (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {row.status}
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
              <tr className="bg-secondary/40 align-top">
                <td className="px-3 py-2 font-semibold">Totale</td>
                <td className="px-3 py-2 text-right text-muted-foreground tabular-nums line-through">
                  {totalPrevious}
                </td>
                <td className="px-3 py-2">
                  <span className="font-semibold tabular-nums">{total}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    700 € sito + 50 € dominio e casella email
                  </span>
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

      {/* Gestione e crescita */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Rocket aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Gestione e crescita del sito
            </h2>
          </div>
          <p className="mt-2 text-muted-foreground">
            Il sito lo gestisco io. Il cliente non deve aggiornare nulla in
            autonomia: testi, immagini, articoli, aggiornamenti tecnici e
            sicurezza sono a mio carico. Il primo anno è incluso nel prezzo, dal
            secondo anno si passa all'abbonamento.
          </p>
          <ul className="mt-5 flex flex-col gap-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Gestione diretta: mantengo io la gestione tecnica, gli
              aggiornamenti e la crescita continua del sito.
            </li>
            <li className="flex items-start gap-2.5">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Primo anno incluso nel totale di 750 €: nessun costo in più.
            </li>
            <li className="flex items-start gap-2.5">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              Dal secondo anno l'abbonamento copre gestione, aggiornamenti e
              crescita.
            </li>
          </ul>
        </div>
      </section>

      {/* Crescita prevista */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <TrendingUp aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Come può crescere il sito (stima)
          </h2>
        </div>
        <p className="mt-2 text-muted-foreground">
          Piano di lavoro del primo anno, basato su quanto proposto. Sono
          obiettivi stimati, non garantiti: dipendono da concorrenza, contenuti e
          tempo.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-3 py-2 font-semibold">Periodo</th>
                <th className="px-3 py-2 font-semibold">Cosa faccio io</th>
                <th className="px-3 py-2 font-semibold">Obiettivo (stima)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {growthPlan.map((row) => (
                <tr key={row.period} className="align-top">
                  <td className="px-3 py-2 font-medium">{row.period}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.work}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.goal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rientro della spesa */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Euro aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Quando rientra la spesa (stima)
            </h2>
          </div>
          <p className="mt-2 text-muted-foreground">
            Costo una tantum: 750 €, gestione del primo anno compresa. Con un
            margine stimato del 15% su un lavoro, un solo cantiere ottenuto dal
            sito copre tutta la spesa.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
                <tr>
                  <th className="px-3 py-2 font-semibold">Tipo di lavoro</th>
                  <th className="px-3 py-2 font-semibold text-right">
                    Valore cantiere
                  </th>
                  <th className="px-3 py-2 font-semibold text-right">
                    Margine al 15%
                  </th>
                  <th className="px-3 py-2 font-semibold text-right">
                    Per rientrare dei 750 €
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {roiRows.map((row) => (
                  <tr key={row.scenario} className="align-top">
                    <td className="px-3 py-2">{row.scenario}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                      {row.value}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                      {row.margin}
                    </td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums">
                      {row.jobs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-5 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li className="list-disc pl-5">
              Con un solo cantiere il costo è già coperto. Il tempo dipende da
              quando arriva il primo contatto: stima tra il 3° e il 9° mese.
            </li>
            <li className="list-disc pl-5">
              I valori dei cantieri sono esempi tipici del settore, non preventivi
              del cliente. Il margine del 15% è un'ipotesi di calcolo.
            </li>
            <li className="list-disc pl-5">
              I risultati non sono garantiti: dipendono da concorrenza, contenuti
              e tempo.
            </li>
          </ul>
        </div>
      </section>

      {/* Dilazione pagamento */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <CreditCard aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Pagamento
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
            Chi gestisce il sito
          </h2>
          <p className="mt-2 text-muted-foreground">
            Il cliente non deve gestire il sito in autonomia. La gestione è tutta
            a mio carico e il primo anno è compreso nel prezzo.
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
            Il costo a token della chat è incluso fino a 5.000 conversazioni al
            mese. Oltre questa soglia il budget è a carico del cliente, al solo
            costo di consumo.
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