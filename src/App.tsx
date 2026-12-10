import { MobileCtaBar } from "~/components/mobile-cta-bar"
import { SiteFooter } from "~/components/site-footer"
import { SiteHeader } from "~/components/site-header"
import { useRoute } from "~/lib/router"
import { ComingSoonPage } from "~/pages/coming-soon"
import { HomePage } from "~/pages/home"
import { MetodoPage } from "~/pages/metodo"
import { ServiziPage } from "~/pages/servizi"

const pageTitles: Record<string, string> = {
  "/lavori": "Lavori e cantieri",
  "/chi-siamo": "Chi siamo",
  "/contatti": "Contatti e preventivi",
  "/eccellenza-certificata": "Eccellenza Certificata e Responsabilità",
}

function App() {
  const path = useRoute()
  const title = pageTitles[path]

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
        ) : (
          <ComingSoonPage title={title ?? "Pagina non trovata"} />
        )}
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </div>
  )
}

export default App
