import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({ className = "", size = "md" }: BrandLogoProps) {
  const scales = {
    sm: "scale-75",
    md: "scale-100",
    lg: "scale-125",
  };

  return (
    <Link
      href="/"
      aria-label="Definitely-Chosen Ministries — Home"
      className={`inline-flex flex-col items-center select-none group ${scales[size]} ${className}`}
      style={{ transformOrigin: "top left" }}
    >
      {/* Butterfly SVG */}
      <svg
        width="48"
        height="28"
        viewBox="0 0 48 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-[-4px] opacity-90 group-hover:opacity-100 transition-opacity duration-300"
      >
        <defs>
          <linearGradient id="butterfly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D58D" />
            <stop offset="50%" stopColor="#C58A32" />
            <stop offset="100%" stopColor="#E4B45E" />
          </linearGradient>
        </defs>
        {/* Left upper wing */}
        <path
          d="M24 14 C20 8, 10 4, 4 8 C0 11, 2 18, 8 18 C14 18, 20 16, 24 14Z"
          fill="url(#butterfly-grad)"
          opacity="0.9"
        />
        {/* Left lower wing */}
        <path
          d="M24 14 C18 16, 10 20, 8 24 C6 27, 10 28, 14 26 C18 24, 22 20, 24 14Z"
          fill="url(#butterfly-grad)"
          opacity="0.75"
        />
        {/* Right upper wing */}
        <path
          d="M24 14 C28 8, 38 4, 44 8 C48 11, 46 18, 40 18 C34 18, 28 16, 24 14Z"
          fill="url(#butterfly-grad)"
          opacity="0.9"
        />
        {/* Right lower wing */}
        <path
          d="M24 14 C30 16, 38 20, 40 24 C42 27, 38 28, 34 26 C30 24, 26 20, 24 14Z"
          fill="url(#butterfly-grad)"
          opacity="0.75"
        />
        {/* Body */}
        <ellipse cx="24" cy="14" rx="1.5" ry="6" fill="#C58A32" />
        {/* Antennae */}
        <path d="M23 8 C21 5, 19 3, 17 1" stroke="#C58A32" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <path d="M25 8 C27 5, 29 3, 31 1" stroke="#C58A32" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <circle cx="17" cy="1" r="1" fill="#F5D58D" />
        <circle cx="31" cy="1" r="1" fill="#F5D58D" />
      </svg>

      {/* "Definitely-Chosen" in script */}
      <span
        className="block leading-none tracking-wide"
        style={{
          fontFamily: "var(--font-great-vibes), cursive",
          fontSize: "2.1rem",
          background: "linear-gradient(135deg, #F5D58D 0%, #C58A32 40%, #E4B45E 70%, #F5D58D 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 1px 2px rgba(197,138,50,0.4))",
        }}
      >
        Definitely-Chosen
      </span>

      {/* "MINISTRIES" subtitle */}
      <span
        className="block tracking-[0.35em] text-[0.55rem] font-medium mt-[-2px]"
        style={{
          fontFamily: "var(--font-montserrat), sans-serif",
          color: "#D9CAB8",
          letterSpacing: "0.35em",
        }}
      >
        MINISTRIES
      </span>
    </Link>
  );
}
