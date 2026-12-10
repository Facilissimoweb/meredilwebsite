// Dati reali dell'attività Meredil.
export const site = {
  name: "Meredil",
  tagline: "Edilizia, posa, restauro e costruzioni",
  shortPitch:
    "Pavimenti, rivestimenti, restauro di vecchi edifici e nuove costruzioni. Un solo referente, dal sopralluogo alla consegna.",
  // Numero unico per le chiamate.
  phoneLabel: "320 660 7333",
  phoneHref: "tel:+393206607333",
  // WhatsApp attivo su entrambi i numeri.
  whatsappLabel: "320 660 7333",
  whatsappHref:
    "https://wa.me/393206607333?text=Buongiorno%2C%20vorrei%20un%20preventivo%20per%20un%20cantiere.",
  whatsappAltLabel: "366 315 4592",
  whatsappAltHref:
    "https://wa.me/393663154592?text=Buongiorno%2C%20vorrei%20un%20preventivo%20per%20un%20cantiere.",
  email: "info@meredil.it",
  emailHref: "mailto:info@meredil.it",
  area: "Treia, Marche, Italia",
  vat: "P.IVA 02151460439",
  owner: "Il titolare",
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/servizi", label: "Servizi" },
  { href: "/lavori", label: "Lavori" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/contatti", label: "Contatti" },
]

export const services = [
  {
    slug: "pavimenti-rivestimenti",
    title: "Pavimenti e rivestimenti",
    kicker: "Posa",
    subtitle: "Precisione millimetrica per interni ed esterni.",
    description:
      "La posa fa la differenza tra un buon materiale e un risultato che dura nel tempo. Realizziamo pavimentazioni e rivestimenti per bagni, cucine, zone giorno e spazi esterni, lavorando gres porcellanato, ceramica, cotto e pietra naturale. Curiamo con attenzione la preparazione dei sottofondi, le pendenze e le fughe per garantire superfici planari, solide e rifinite a regola d'arte.",
    points: [
      "Posa di gres, ceramica, cotto e pietra",
      "Rifacimento bagni, cucine e terrazzi",
      "Preparazione massetti e impermeabilizzazioni",
    ],
    image: "/images/cantiere-pavimenti.jpg",
    imageAlt:
      "Posa di gres di grande formato in un soggiorno luminoso, con livellini e stucco",
  },
  {
    slug: "restauro-vecchi-edifici",
    title: "Restauro vecchi edifici",
    kicker: "Recupero",
    subtitle: "Recuperiamo il carattere degli edifici esistenti.",
    description:
      "Intervenire su una casa datata o su un fabbricato rurale richiede occhio tecnico e rispetto per la struttura originale. Ci occupiamo del risanamento di murature, facciate, intonaci e solai, risolvendo problemi di umidità e usura. Uniamo le tecniche costruttive tradizionali a materiali moderni e traspiranti per restituire sicurezza, comfort e valore agli immobili di una volta.",
    points: [
      "Risanamento murature e facciate",
      "Rifacimento intonaci, tetti e consolidamenti leggeri",
      "Ristrutturazione completa di casali e abitazioni",
    ],
    image: "/images/cantiere-interni.jpg",
    imageAlt:
      "Interno in restauro con intonaco a calce, travi in legno e pavimento in cotto",
  },
  {
    slug: "nuove-costruzioni",
    title: "Nuove costruzioni",
    kicker: "Cantiere",
    subtitle: "Dal terreno alle finiture, un unico referente.",
    description:
      "Realizziamo piccoli fabbricati residenziali, ampliamenti, annessi e strutture ex novo. Essendo una realtà snella, seguiamo il progetto passo dopo passo — dagli scavi e dalle opere murarie fino alle tramezzature e alle finiture — dialogando direttamente con te e con il tuo tecnico per evitare imprevisti e garantire un lavoro pulito.",
    points: [
      "Edifici residenziali, ampliamenti e pertinenze",
      "Opere murarie, massetti e tramezzature",
      "Gestione diretta e coordinata del cantiere",
    ],
    image: "/images/cantiere-nuova-costruzione.jpg",
    imageAlt:
      "Cantiere di una nuova casa bifamiliare con murature in laterizio e ponteggi",
  },
]

export const steps = [
  {
    title: "Sopralluogo",
    description:
      "Guardiamo il cantiere di persona, misuriamo e capiamo cosa serve davvero.",
  },
  {
    title: "Preventivo scritto",
    description:
      "Voci chiare, materiali indicati e tempi definiti. Nessun costo nascosto.",
  },
  {
    title: "Cantiere e consegna",
    description:
      "Una sola persona segue i lavori e ti aggiorna. Consegna e controllo finale.",
  },
]

export const projects = [
  {
    slug: "casa-di-campagna",
    title: "Casa di campagna",
    category: "Restauro",
    place: "Appennino bolognese",
    year: "2025",
    image: "/images/hero-restauro.jpg",
    description:
      "Recupero di facciata in sasso e intonaco a calce, con ripresa dei davanzali e dei cornicioni.",
  },
  {
    slug: "soggiorno-grandi-formati",
    title: "Soggiorno in grandi formati",
    category: "Posa",
    place: "Bologna",
    year: "2025",
    image: "/images/cantiere-pavimenti.jpg",
    description:
      "Posa di gres 120x120 su massetto nuovo, con livellamento e fughe minime.",
  },
  {
    slug: "bagno-terracotta",
    title: "Bagno in terracotta",
    category: "Ristrutturazione",
    place: "Casalecchio di Reno",
    year: "2024",
    image: "/images/cantiere-bagno.jpg",
    description:
      "Rifacimento completo del bagno: demolizioni, impianti, rivestimento e doccia a filo pavimento.",
  },
  {
    slug: "villa-bifamiliare",
    title: "Villa bifamiliare",
    category: "Nuova costruzione",
    place: "Zola Predosa",
    year: "2024",
    image: "/images/cantiere-nuova-costruzione.jpg",
    description:
      "Due unità dal grezzo alla consegna: murature, copertura e coordinamento degli impianti.",
  },
  {
    slug: "interni-in-pietra",
    title: "Interni in pietra",
    category: "Restauro",
    place: "Sasso Marconi",
    year: "2023",
    image: "/images/cantiere-interni.jpg",
    description:
      "Recupero di volte e solai in legno, con intonaco a calce e pavimento in cotto.",
  },
  {
    slug: "portico-esterno",
    title: "Portico esterno",
    category: "Posa",
    place: "San Lazzaro di Savena",
    year: "2023",
    image: "/images/cantiere-esterni.jpg",
    description:
      "Pavimentazione in gres antiscivolo per portico e camminamenti, con pendenze corrette.",
  },
]
