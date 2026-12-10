import { Link } from "~/lib/router"

export function Logo({
  onNavigate,
  variant = "compact",
}: {
  onNavigate?: () => void
  variant?: "compact" | "full"
}) {
  if (variant === "full") {
    return (
      <Link
        href="/"
        onNavigate={onNavigate}
        className="inline-flex"
        aria-label="Meredil, vai alla home"
      >
        <img
          src="/images/logo-meredil.png"
          alt="Meredil, impresa edile"
          className="h-24 w-auto"
        />
      </Link>
    )
  }

  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className="flex items-center gap-2.5"
      aria-label="Meredil, vai alla home"
    >
      <img
        src="/images/logo-meredil-mark.png"
        alt=""
        className="h-11 w-auto"
      />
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
