import type { ReactNode } from "react"
import { ShieldCheck } from "lucide-react"
import { RoofDivider } from "~/components/brand"
import { Badge } from "~/components/ui/badge"
import { resetConsent } from "~/lib/consent"
import { site } from "~/lib/site"

const updated = "10 dicembre 2026"

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "titolare",
    title: "1. Titolare del trattamento",
    body: (
      <p>
        Il titolare del trattamento è <strong>{site.name}</strong>, impresa
        edile con sede a {site.area} — {site.vat}. Per qualsiasi domanda su
        questa informativa scrivi a{" "}
        <a
          href={site.emailHref}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {site.email}
        </a>{" "}
        o chiama il {site.phoneLabel}.
      </p>
    ),
  },
  {
    id: "dati",
    title: "2. Quali dati trattiamo",
    body: (
      <>
        <p>Trattiamo solo i dati necessari a risponderti e a lavorare.</p>
        <ul className="flex flex-col gap-2 pl-5">
          <li className="list-disc">
            <strong>Dati di navigazione.</strong> Il server che ospita il sito
            può registrare indirizzo IP, data e ora della visita, pagine
            richieste, tipo di browser e dispositivo. Servono a far funzionare
            il sito e a difenderlo da abusi.
          </li>
          <li className="list-disc">
            <strong>Dati che ci invii.</strong> Nome, email, numero di telefono
            e contenuto del messaggio, quando ci contatti per email, telefono o
            WhatsApp e quando ci chiedi un sopralluogo o un preventivo.
          </li>
          <li className="list-disc">
            <strong>Dati del cantiere.</strong> Indirizzo dell'immobile,
            documenti e dati tecnici necessari al preventivo e al contratto.
          </li>
        </ul>
        <p>
          Non chiediamo dati particolari (art. 9 GDPR) e non facciamo
          profilazione. Il sito non ha moduli di registrazione e non vende
          dati.
        </p>
      </>
    ),
  },
  {
    id: "finalita",
    title: "3. Finalità e basi giuridiche",
    body: (
      <ul className="flex flex-col gap-2 pl-5">
        <li className="list-disc">
          Rispondere alle tue richieste e preparare il preventivo — art. 6.1.b
          GDPR (misure precontrattuali).
        </li>
        <li className="list-disc">
          Eseguire il contratto d'appalto e gestire il cantiere — art. 6.1.b
          GDPR.
        </li>
        <li className="list-disc">
          Rispettare obblighi di legge, fiscali e di sicurezza nei cantieri —
          art. 6.1.c GDPR.
        </li>
        <li className="list-disc">
          Tenere il sito sicuro e tutelare i nostri diritti — art. 6.1.f GDPR
          (legittimo interesse).
        </li>
      </ul>
    ),
  },
  {
    id: "cookie",
    title: "4. Cookie e tecnologie simili",
    body: (
      <>
        <p>
          Il sito non installa cookie di profilazione, non usa statistiche di
          terze parti e non incorpora mappe, video o font esterni: immagini,
          icone e caratteri sono serviti dal nostro dominio.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-3 py-2 font-semibold">Strumento</th>
                <th className="px-3 py-2 font-semibold">Tipo</th>
                <th className="px-3 py-2 font-semibold">Durata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-3 py-2">
                  <code className="text-xs">meredil-cookie-consent</code>
                  <span className="block text-xs text-muted-foreground">
                    Memorizza la tua scelta sul banner (archivio locale del
                    browser, non un cookie).
                  </span>
                </td>
                <td className="px-3 py-2">Tecnico, necessario</td>
                <td className="px-3 py-2">Fino alla cancellazione</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Nessun altro cookie è presente. I pulsanti WhatsApp e telefono
          aprono servizi esterni solo se li clicchi: da quel momento valgono le
          informative di WhatsApp (Meta) e del tuo gestore telefonico.
        </p>
      </>
    ),
  },
  {
    id: "destinatari",
    title: "5. Chi può vedere i dati",
    body: (
      <>
        <p>
          I dati sono trattati dal personale autorizzato di {site.name} e da
          fornitori che ci aiutano a lavorare: hosting e posta elettronica,
          consulente fiscale, tecnici e professionisti del cantiere. Sono
          nominati responsabili del trattamento ai sensi dell'art. 28 GDPR e
          ricevono solo i dati necessari.
        </p>
        <p>
          Non vendiamo e non cediamo dati a terzi per finalità commerciali. Li
          comunichiamo alle autorità solo quando la legge lo richiede.
        </p>
      </>
    ),
  },
  {
    id: "trasferimenti",
    title: "6. Trasferimenti fuori dallo Spazio Economico Europeo",
    body: (
      <p>
        Non trasferiamo dati fuori dallo SEE. Se in futuro un fornitore lo
        rendesse necessario, useremo solo fornitori con garanzie adeguate
        (decisione di adeguatezza o clausole contrattuali standard della
        Commissione Europea) e aggiorneremo questa pagina.
      </p>
    ),
  },
  {
    id: "conservazione",
    title: "7. Per quanto tempo",
    body: (
      <ul className="flex flex-col gap-2 pl-5">
        <li className="list-disc">
          Richieste di informazioni e preventivi non accettati: fino a 24 mesi.
        </li>
        <li className="list-disc">
          Contratti, fatture e documenti di cantiere: 10 anni, per obblighi
          fiscali e di legge.
        </li>
        <li className="list-disc">
          Registri tecnici del server: il tempo minimo necessario alla
          sicurezza, di norma non oltre 30 giorni.
        </li>
      </ul>
    ),
  },
  {
    id: "diritti",
    title: "8. I tuoi diritti",
    body: (
      <>
        <p>
          Puoi chiedere in ogni momento l'accesso ai tuoi dati, la rettifica,
          la cancellazione, la limitazione del trattamento, l'opposizione e la
          portabilità (artt. 15-22 GDPR). Puoi revocare il consenso quando il
          trattamento si basa su di esso.
        </p>
        <p>
          Se pensi che il trattamento non rispetti la legge puoi presentare
          reclamo al Garante per la protezione dei dati personali
          (www.garanteprivacy.it).
        </p>
      </>
    ),
  },
  {
    id: "contatti",
    title: "9. Come scriverci",
    body: (
      <p>
        Scrivi a{" "}
        <a
          href={site.emailHref}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {site.email}
        </a>
        . Rispondiamo entro un mese dalla richiesta. Se la richiesta è
        complessa possiamo prorogare il termine di altri due mesi, dandoti
        notizia.
      </p>
    ),
  },
  {
    id: "modifiche",
    title: "10. Modifiche",
    body: (
      <p>
        Possiamo aggiornare questa informativa se cambiano i servizi o la
        normativa. La data in alto indica la versione in vigore. Le modifiche
        importanti saranno segnalate sul sito.
      </p>
    ),
  },
]

export function PrivacyPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16">
          <Badge
            variant="outline"
            className="gap-2 border-primary/30 bg-primary/5 text-primary"
          >
            <ShieldCheck aria-hidden="true" className="size-3" />
            Trasparenza
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Privacy e cookie policy
          </h1>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            Come trattiamo i dati di chi visita il sito e ci chiede un
            preventivo, ai sensi del Regolamento UE 2016/679 (GDPR) e del
            D.Lgs. 196/2003.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Ultimo aggiornamento: {updated}
          </p>
          <p className="mt-4 text-sm">
            <a
              href={site.emailHref}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
      </section>

      <RoofDivider className="text-primary/30" />

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-9">
          {sections.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-3 flex flex-col gap-3 text-sm text-pretty text-muted-foreground sm:text-base">
                {section.body}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 rounded-xl border border-border/80 bg-secondary/40 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Vuoi cambiare la scelta fatta sul banner?
          </p>
          <button
            type="button"
            onClick={() => resetConsent()}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            Gestisci le preferenze cookie
          </button>
        </div>
      </section>
    </>
  )
}
