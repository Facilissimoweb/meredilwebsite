import { MessageCircle, Phone } from "lucide-react"
import { cn } from "cn"
import { buttonVariants } from "~/components/ui/button"
import { site } from "~/lib/site"

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          className={cn(buttonVariants({ variant: "outline" }), "h-11 text-sm")}
        >
          <Phone aria-hidden="true" />
          Chiama
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "default" }), "h-11 text-sm")}
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
