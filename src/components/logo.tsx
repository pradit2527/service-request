import Image from "next/image";

// The AIDC Tech app icon (public/brand/aidc-icon.png, 512x512, transparent corners): a blue glass square in a
// silver frame with the gold ticket and gear. A soft light runs behind it (the `logo-runner` utility in
// globals.css); visitors who prefer reduced motion get a still glow.

const SIZES = {
  xs: { box: "h-9 w-9", px: 36 },
  sm: { box: "h-14 w-14", px: 56 },
  md: { box: "h-[88px] w-[88px]", px: 88 },
  lg: { box: "h-40 w-40", px: 160 },
} as const;

export function Logo({ size = "md", priority = false, className = "" }: { size?: keyof typeof SIZES; priority?: boolean; className?: string }) {
  const { box, px } = SIZES[size];

  return (
    <span className={`relative inline-block shrink-0 ${box} ${className}`}>
      {/* Soft glow that follows the running light, behind the icon */}
      <span className="pointer-events-none absolute -inset-2 overflow-hidden rounded-3xl opacity-60 blur-lg" aria-hidden>
        <span className="logo-runner" />
      </span>
      <Image
        src="/brand/aidc-icon.png"
        alt="AIDC Tech"
        width={512}
        height={512}
        sizes={`${px}px`}
        priority={priority}
        className="relative block h-full w-full drop-shadow-lg"
      />
    </span>
  );
}
