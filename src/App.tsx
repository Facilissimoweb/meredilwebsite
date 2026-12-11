import { useEffect } from "react"
import { ChatWidget } from "~/components/chat-widget"
import { CookieBanner } from "~/components/cookie-banner"
import { MobileCtaBar } from "~/components/mobile-cta-bar"
import { SiteFooter } from "~/components/site-footer"
import { SiteHeader } from "~/components/site-header"
import { applyPageMeta } from "~/lib/page-meta"
import { useRoute } from "~/lib/router"
import { ComingSoonPage } from "~/pages/coming-soon"
import { HomePage } from "~/pages/home"
import { MetodoPage } from "~/pages/metodo"
import { PrivacyPage } from "~/pages/privacy"
import { PropostaPage } from "~/pages/proposta"
import { ServiziPage } from "~/pages/servizi"

const pageTitles: Record<string, string> = {
  "/lavori": "Lavori e cantieri",
  "/proposta": "Proposta di vendita — sito web Meredil",
  "/chi-siamo": "Chi siamo",
  "/contatti": "Contatti e preventivi",
  "/eccellenza-certificata": "Eccellenza Certificata e Responsabilità",
  "/privacy": "Privacy e cookie policy",
}

function App() {
  const path = useRoute()
  const title = pageTitles[path]

  useEffect(() => {
    applyPageMeta(path)
  }, [path])

  return (
    <div className="flex min-h-screen flex-col pb-20 md:pb-0">
      <SiteHeader />
      <main className="flex-1">
        {path === "/" ? (
          <HomePage />
        ) : path === "/servizi" ? (
          <ServiziPage />
        ) : path === "/eccellenza-certificata" ? (
          <MetodoPage />
        ) : path === "/privacy" ? (
          <PrivacyPage />
        ) : path === "/proposta" ? (
          <PropostaPage />
        ) : (
          <ComingSoonPage title={title ?? "Pagina non trovata"} />
        )}
      </main>
      <SiteFooter />
      <MobileCtaBar />
      <ChatWidget />
      <CookieBanner />
    </div>
  )
}

export default App
