export default function DecorativeWaves() {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 5 }}
    >
      {/* Upper-left corner ornamental accent */}
      <div
        className="absolute top-0 left-0 w-64 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(197,138,50,0.08) 0%, transparent 70%)",
        }}
      />

      {/* SVG wave stack */}
      <svg
        viewBox="0 0 1648 220"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full"
        style={{ height: "clamp(100px, 14vw, 220px)", display: "block" }}
      >
        <defs>
          {/* Metallic gold gradient */}
          <linearGradient id="gold-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5E1A" stopOpacity="0.9" />
            <stop offset="15%" stopColor="#C58A32" stopOpacity="1" />
            <stop offset="35%" stopColor="#F5D58D" stopOpacity="1" />
            <stop offset="50%" stopColor="#E4B45E" stopOpacity="1" />
            <stop offset="65%" stopColor="#F5D58D" stopOpacity="1" />
            <stop offset="85%" stopColor="#C58A32" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5E1A" stopOpacity="0.9" />
          </linearGradient>

          {/* Gold ribbon highlight */}
          <linearGradient id="gold-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5D58D" stopOpacity="0.6" />
            <stop offset="40%" stopColor="#C58A32" stopOpacity="0" />
          </linearGradient>

          {/* Cream wave gradient */}
          <linearGradient id="cream-wave" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D9CAB8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F8F3EA" stopOpacity="1" />
          </linearGradient>

          {/* Shadow edge */}
          <linearGradient id="shadow-edge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#08080B" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#08080B" stopOpacity="0" />
          </linearGradient>

          {/* Mask for smooth fade at edges */}
          <mask id="wave-mask">
            <rect width="1648" height="220" fill="white" />
          </mask>
        </defs>

        {/* Wave 3 — dark shadow depth layer (behind everything) */}
        <path
          d="M0 180 C200 160, 400 140, 600 155 C800 170, 1000 185, 1200 170 C1400 155, 1550 145, 1648 150 L1648 220 L0 220 Z"
          fill="rgba(8,8,11,0.6)"
        />

        {/* Wave 2 — broad cream base */}
        <path
          d="M0 195 C150 175, 350 158, 550 168 C750 178, 950 195, 1150 182 C1350 169, 1500 158, 1648 162 L1648 220 L0 220 Z"
          fill="url(#cream-wave)"
        />

        {/* Wave 1 — metallic gold ribbon (main) */}
        <path
          d="M-10 168 C100 148, 280 128, 480 142 C680 156, 880 172, 1080 158 C1280 144, 1450 130, 1658 138 L1658 162 C1450 154, 1280 168, 1080 182 C880 196, 680 180, 480 166 C280 152, 100 172, -10 192 Z"
          fill="url(#gold-ribbon)"
        />

        {/* Gold ribbon highlight sheen */}
        <path
          d="M-10 168 C100 148, 280 128, 480 142 C680 156, 880 172, 1080 158 C1280 144, 1450 130, 1658 138 L1658 148 C1450 140, 1280 154, 1080 168 C880 182, 680 166, 480 152 C280 138, 100 158, -10 178 Z"
          fill="url(#gold-highlight)"
        />

        {/* Thin gold accent line above ribbon */}
        <path
          d="M-10 165 C100 145, 280 125, 480 139 C680 153, 880 169, 1080 155 C1280 141, 1450 127, 1658 135"
          stroke="rgba(245,213,141,0.5)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  );
}
