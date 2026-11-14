import Image from "next/image";
import Link from "next/link";
import emblem from "@/public/images/Radiant Golden Cross Between Open Hands.png";

interface BrandLogoProps {
  className?: string;
  /** sm = header, md = footer, lg = large placements */
  size?: "sm" | "md" | "lg";
}

/*
 * Cross geometry measured from the source image (1304 × 1206), as % of the image box:
 *   center            x 50%,     y 22.06%
 *   vertical beam     y 1.7%  → 84.6%   (center sits 24.5% down the beam)
 *   horizontal beam   x 25.3% → 75.2%
 */
const CROSS = { x: 50, y: 22.06, vTop: 1.7, vBottom: 84.6, hLeft: 25.3, hRight: 75.2 };
const V_ORIGIN = ((CROSS.y - CROSS.vTop) / (CROSS.vBottom - CROSS.vTop)) * 100;
const H_ORIGIN = ((CROSS.x - CROSS.hLeft) / (CROSS.hRight - CROSS.hLeft)) * 100;
const BEAM = 4; // beam thickness, % of the image box

const SIZES = {
  sm: {
    emblem: "h-[52px] lg:h-[62px]",
    sizes: "(min-width: 1024px) 72px, 60px",
    gap: "gap-3 lg:gap-4",
    word: "text-[1.55rem] lg:text-[1.9rem]",
    sub: "text-[0.5rem] lg:text-[0.56rem]",
  },
  md: {
    emblem: "h-[76px]",
    sizes: "84px",
    gap: "gap-4",
    word: "text-[2.3rem]",
    sub: "text-[0.64rem]",
  },
  lg: {
    emblem: "h-[104px]",
    sizes: "116px",
    gap: "gap-5",
    word: "text-[3.1rem]",
    sub: "text-[0.8rem]",
  },
} as const;

export default function BrandLogo({ className = "", size = "md" }: BrandLogoProps) {
  const s = SIZES[size];

  return (
    <Link
      href="/"
      aria-label="Chosen Ministries — Home"
      className={`inline-flex items-center select-none group rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#08080B] ${s.gap} ${className}`}
    >
      {/* Radiant Golden Cross emblem — the cross pulses along both beams */}
      <span
        className={`relative block shrink-0 aspect-[1304/1206] drop-shadow-[0_0_8px_rgba(197,138,50,0.45)] transition-[filter] duration-300 group-hover:drop-shadow-[0_0_12px_rgba(245,213,141,0.7)] ${s.emblem}`}
      >
        <Image
          src={emblem}
          alt=""
          sizes={s.sizes}
          className="w-full h-full object-contain"
          loading="eager"
          style={{
            // Soften the flat cut-off at the wrists
            maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
          }}
        />

        {/* Vertical beam pulse */}
        <span
          aria-hidden="true"
          className="dc-beam-y pointer-events-none absolute rounded-full mix-blend-screen"
          style={{
            left: `calc(${CROSS.x}% - ${BEAM / 2}%)`,
            width: `${BEAM}%`,
            top: `${CROSS.vTop}%`,
            height: `${CROSS.vBottom - CROSS.vTop}%`,
            transformOrigin: `50% ${V_ORIGIN}%`,
            background: `linear-gradient(to bottom, rgba(255,200,90,0) 0%, rgba(255,236,180,0.9) ${V_ORIGIN * 0.6}%, #FFFFFF ${V_ORIGIN}%, rgba(255,232,170,0.85) ${V_ORIGIN + 20}%, rgba(255,190,80,0) 100%)`,
          }}
        />

        {/* Horizontal beam pulse */}
        <span
          aria-hidden="true"
          className="dc-beam-x pointer-events-none absolute rounded-full mix-blend-screen"
          style={{
            top: `calc(${CROSS.y}% - ${BEAM / 2}%)`,
            height: `${BEAM}%`,
            left: `${CROSS.hLeft}%`,
            width: `${CROSS.hRight - CROSS.hLeft}%`,
            transformOrigin: `${H_ORIGIN}% 50%`,
            background: `linear-gradient(to right, rgba(255,200,90,0) 0%, rgba(255,236,180,0.9) 25%, #FFFFFF ${H_ORIGIN}%, rgba(255,236,180,0.9) 75%, rgba(255,200,90,0) 100%)`,
          }}
        />

        {/* Glow at the intersection */}
        <span
          aria-hidden="true"
          className="dc-cross-glow pointer-events-none absolute rounded-full mix-blend-screen"
          style={{
            left: `${CROSS.x}%`,
            top: `${CROSS.y}%`,
            width: "30%",
            aspectRatio: "1",
            background:
              "radial-gradient(circle, rgba(255,252,240,1) 0%, rgba(245,213,141,0.55) 35%, transparent 70%)",
          }}
        />
      </span>

      {/* Wordmark: CHOSEN over MINISTRIES */}
      <span className="flex flex-col items-stretch" aria-hidden="true">
        <span
          className={`block leading-none font-semibold tracking-[0.28em] mr-[-0.28em] ${s.word}`}
          style={{
            fontFamily: "var(--font-cormorant), serif",
            background: "linear-gradient(135deg, #F5D58D 0%, #E4B45E 40%, #C58A32 70%, #F5D58D 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 1px 2px rgba(197,138,50,0.35))",
          }}
        >
          CHOSEN
        </span>
        {/* MINISTRIES centered between gold hairlines, matching CHOSEN's width */}
        <span className="flex items-center gap-2 mt-1.5">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-[#C58A32]/85" />
          <span
            className={`font-medium text-[#D9CAB8] tracking-[0.34em] mr-[-0.34em] ${s.sub}`}
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            MINISTRIES
          </span>
          <span className="h-px flex-1 bg-linear-to-l from-transparent to-[#C58A32]/85" />
        </span>
      </span>
    </Link>
  );
}
