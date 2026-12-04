import { FileCog, TriangleAlert, Zap } from "lucide-react";
import type { SystemKey } from "@/lib/systems";

const SIZES = {
  md: { tile: "h-32 w-32 sm:h-36 sm:w-36", icon: "h-14 w-14 sm:h-16 sm:w-16", label: "text-[10px] sm:text-[11px]" },
  lg: { tile: "h-40 w-40 sm:h-48 sm:w-48", icon: "h-20 w-20 sm:h-24 sm:w-24", label: "text-xs sm:text-sm" },
} as const;

/**
 * The square tile that opens a system: a glossy blue button with a gold picture and a gold label, like the two
 * icons the company drew for its systems (a document with a cog for service requests, a warning sign with a bolt for
 * incidents). A tile for a system that is not open yet is drawn greyed out.
 */
export function SystemTile({ system, label, size = "lg", muted = false, className = "" }: { system: SystemKey; label: string; size?: keyof typeof SIZES; muted?: boolean; className?: string }) {
  const s = SIZES[size];
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-[22%] bg-linear-to-b from-sky-400 via-blue-600 to-blue-900 shadow-xl shadow-blue-950/60 ring-1 ring-sky-200/50 ring-inset ${s.tile} ${muted ? "grayscale-[0.6] opacity-60" : ""} ${className}`}
      aria-hidden
    >
      {/* The shine on the top half, which makes the tile look like glass. */}
      <span className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/35 to-white/0" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-2 text-amber-300 [filter:drop-shadow(0_2px_3px_rgba(0,0,0,0.45))]">
        {system === "srm" ? (
          <FileCog className={s.icon} strokeWidth={1.6} />
        ) : (
          <span className="relative">
            <TriangleAlert className={s.icon} strokeWidth={1.6} />
            <Zap className="absolute -right-1 -bottom-1 h-[38%] w-[38%] fill-amber-300 text-amber-300" strokeWidth={1.6} />
          </span>
        )}
        <span className={`text-center leading-tight font-bold tracking-[0.18em] uppercase ${s.label}`}>{label}</span>
      </span>
    </span>
  );
}
