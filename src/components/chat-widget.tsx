import { useEffect, useRef, useState } from "react"
import { ArrowUp, Loader2, RotateCcw, X } from "lucide-react"
import { cn } from "cn"
import { onConsentChange, readConsent } from "~/lib/consent"
import { site } from "~/lib/site"

type ChatMessage = { id: string; role: "user" | "assistant"; content: string }

const greeting =
  "Ciao, sono l'assistente di Meredil. Posso spiegarti i servizi, i tempi di un cantiere e come funziona il preventivo. Cosa vuoi sapere?"

const suggestions = [
  "Quanto costa rifare un bagno?",
  "Come funziona il sopralluogo?",
  "Restaurate case in pietra?",
]

/** Icona della chat: fumetto con il profilo del tetto, motivo del logo Meredil. */
function ChatMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7 4.5h18A4.5 4.5 0 0 1 29.5 9v11a4.5 4.5 0 0 1-4.5 4.5h-8.9L9.5 29.5v-5H7A4.5 4.5 0 0 1 2.5 20V9A4.5 4.5 0 0 1 7 4.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M8 17.5 12 13l4 4.5 4-4.5 4 4.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Chiede la risposta al server. Lancia un errore leggibile. */
async function ask(history: ChatMessage[]) {
  let response: Response
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: history.map(({ role, content }) => ({ role, content })),
      }),
      signal: AbortSignal.timeout(30_000),
    })
  } catch (cause) {
    throw new Error(
      cause instanceof DOMException && cause.name === "TimeoutError"
        ? "Il servizio è lento e non ha risposto. Riprova."
        : "Connessione assente. Controlla la rete e riprova."
    )
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      typeof data?.error === "string"
        ? data.error
        : "Il servizio non risponde. Riprova."
    )
  }
  if (typeof data?.reply !== "string") {
    throw new Error("Risposta non valida. Riprova.")
  }

  return data.reply
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "intro", role: "assistant", content: greeting },
  ])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Il banner cookie occupa il fondo schermo sul telefono: la chat aspetta.
  const [consentGiven, setConsentGiven] = useState(() => readConsent() !== null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const sync = () => setConsentGiven(readConsent() !== null)
    sync()
    return onConsentChange(sync)
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" })
  }, [messages, pending])

  /** Chiede la risposta per una conversazione e la aggiunge. */
  async function reply(history: ChatMessage[]) {
    if (pending) return
    setError(null)
    setPending(true)
    try {
      const content = await ask(history)
      setMessages([...history, { id: crypto.randomUUID(), role: "assistant", content }])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Errore inatteso.")
    } finally {
      setPending(false)
    }
  }

  function send(text: string) {
    const question = text.trim()
    if (!question || pending) return

    const history: ChatMessage[] = [
      ...messages,
      { id: crypto.randomUUID(), role: "user", content: question },
    ]
    setMessages(history)
    setInput("")
    void reply(history)
  }

  if (!consentGiven) return null

  return (
    <>
      {open ? null : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Apri la chat con l'assistente Meredil"
          className="fixed right-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 ring-1 ring-primary/40 transition hover:scale-[1.03] hover:bg-brand-deep focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none md:right-6 md:bottom-6"
        >
          <ChatMark className="size-7" />
        </button>
      )}

      {open ? (
        <div
          role="dialog"
          aria-label="Chat con l'assistente Meredil"
          className="fixed right-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 z-[60] mx-auto flex h-[min(70vh,34rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/20 md:right-6 md:bottom-6 md:left-auto md:mx-0"
        >
          <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-foreground/15">
              <ChatMark className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm font-semibold">
                Assistente Meredil
              </p>
              <p className="text-xs text-primary-foreground/80">
                Risposte automatiche sull'edilizia
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Chiudi la chat"
              className="grid size-8 place-items-center rounded-lg text-primary-foreground/80 transition hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <div
            ref={listRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-background/60 px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <p
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line",
                    message.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm border border-border/70 bg-card text-card-foreground"
                  )}
                >
                  {message.content}
                </p>
              </div>
            ))}

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/10"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}

            {pending ? (
              <div className="flex justify-start">
                <p className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border/70 bg-card px-3.5 py-2.5 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Sto scrivendo…
                </p>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => void reply(messages)}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2"
                >
                  <RotateCcw className="size-3" aria-hidden="true" />
                  Riprova
                </button>
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              send(input)
            }}
            className="border-t border-border bg-card px-3 py-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault()
                    send(input)
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder="Scrivi la tua domanda…"
                aria-label="Messaggio per l'assistente"
                className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
              />
              <button
                type="submit"
                disabled={pending || !input.trim()}
                aria-label="Invia il messaggio"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition hover:bg-brand-deep disabled:opacity-40"
              >
                <ArrowUp className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-[0.7rem] leading-snug text-muted-foreground">
              Assistente automatico. Per un preventivo reale chiama{" "}
              <a href={site.phoneHref} className="font-medium underline">
                {site.phoneLabel}
              </a>
              .
            </p>
          </form>
        </div>
      ) : null}
    </>
  )
}
