import { Link } from "~/lib/router"

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className="flex items-center gap-2.5"
      aria-label="Meredil, vai alla home"
    >
      <span className="flex size-9 items-center justify-center rounded-md bg-primary text-sm font-semibold tracking-tight text-primary-foreground">
        ME
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-semibold tracking-[0.12em]">
          MEREDIL
        </span>
        <span className="mt-1 text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
          Impresa edile
        </span>
      </span>
    </Link>
  )
}
