import { useId } from "react"
import { cn } from "cn"

/**
 * Signature motif: the roofline of the logo mark, repeated as a separator.
 * Stroke uses the current text color, so tone it with `text-primary/30`.
 */
export function RoofDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden py-1", className)}
    >
      <svg
        viewBox="0 0 320 16"
        preserveAspectRatio="none"
        className="block h-3 w-full"
      >
        <path
          d="M0 15 L23 4 L46 15 L69 4 L92 15 L115 4 L138 15 L161 4 L184 15 L207 4 L230 15 L253 4 L276 15 L299 4 L320 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

/**
 * Signature motif: the tile grid of the logo mark, as a faint texture.
 * Put it inside a `relative overflow-hidden` container.
 */
export function TileGrid({ className }: { className?: string }) {
  const id = `meredil-tiles-${useId().replace(/:/g, "")}`

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <defs>
        <pattern
          id={id}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/**
 * The logo mark as a very light watermark. White silhouette on dark panels.
 * Put it inside a `relative overflow-hidden` container.
 */
export function LogoWatermark({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo-meredil-mark.png"
      alt=""
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute w-auto select-none opacity-[0.09] [filter:brightness(0)_invert(1)]",
        className
      )}
    />
  )
}
