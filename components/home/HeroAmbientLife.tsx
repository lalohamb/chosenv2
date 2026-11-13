"use client";

export default function HeroAmbientLife() {
  return (
    <>
      {/* ── Inject keyframes + reduced-motion guard ── */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {

          /* Slow horizontal cloud drift */
          @keyframes cloudDrift {
            0%   { transform: translateX(0) translateY(0); opacity: 0.18; }
            50%  { transform: translateX(28px) translateY(-6px); opacity: 0.28; }
            100% { transform: translateX(0) translateY(0); opacity: 0.18; }
          }

          /* Petal fall — diagonal float down */
          @keyframes petalFall {
            0%   { transform: translate(0, -20px) rotate(0deg);   opacity: 0; }
            10%  { opacity: 0.7; }
            80%  { opacity: 0.5; }
            100% { transform: translate(var(--drift), 110vh) rotate(var(--spin)); opacity: 0; }
          }

          /* Gentle sway for grass blades */
          @keyframes grassSway {
            0%   { transform: rotate(var(--lean)) skewX(0deg); }
            50%  { transform: rotate(calc(var(--lean) + 4deg)) skewX(2deg); }
            100% { transform: rotate(var(--lean)) skewX(0deg); }
          }

          /* Subtle parallax breathe on the background */
          @keyframes bgBreathe {
            0%   { transform: scale(1.00) translateY(0px); }
            50%  { transform: scale(1.015) translateY(-6px); }
            100% { transform: scale(1.00) translateY(0px); }
          }

          /* Shimmer light ray pulse */
          @keyframes rayPulse {
            0%   { opacity: 0.04; }
            50%  { opacity: 0.10; }
            100% { opacity: 0.04; }
          }

          .hero-bg-breathe  { animation: bgBreathe 18s ease-in-out infinite; }
          .cloud-drift-1    { animation: cloudDrift 22s ease-in-out infinite; }
          .cloud-drift-2    { animation: cloudDrift 30s ease-in-out infinite reverse; }
          .cloud-drift-3    { animation: cloudDrift 26s ease-in-out 4s infinite; }
          .ray-pulse        { animation: rayPulse 8s ease-in-out infinite; }
        }
      `}</style>

      {/* ── Background breathe wrapper (wraps the actual bg image in HeroSection) ── */}
      {/* We animate a duplicate overlay instead of the bg div to avoid layout shift */}

      {/* ── Light ray shimmer ── */}
      <div
        aria-hidden="true"
        className="ray-pulse absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "conic-gradient(from 200deg at 68% 55%, rgba(245,213,141,0.12) 0deg, transparent 25deg, transparent 335deg, rgba(245,213,141,0.06) 360deg)",
        }}
      />

      {/* ── Cloud wisps ── */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-[2] pointer-events-none"
        viewBox="0 0 1648 928"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cloud 1 — upper right */}
        <g className="cloud-drift-1">
          <ellipse cx="1200" cy="120" rx="160" ry="28" fill="rgba(255,240,220,0.07)" />
          <ellipse cx="1260" cy="108" rx="90" ry="20" fill="rgba(255,240,220,0.05)" />
          <ellipse cx="1140" cy="115" rx="70" ry="16" fill="rgba(255,240,220,0.04)" />
        </g>
        {/* Cloud 2 — mid right */}
        <g className="cloud-drift-2">
          <ellipse cx="1380" cy="220" rx="120" ry="22" fill="rgba(200,180,240,0.06)" />
          <ellipse cx="1440" cy="210" rx="70" ry="16" fill="rgba(200,180,240,0.04)" />
        </g>
        {/* Cloud 3 — far upper */}
        <g className="cloud-drift-3">
          <ellipse cx="950" cy="80" rx="100" ry="18" fill="rgba(255,230,200,0.05)" />
          <ellipse cx="1020" cy="72" rx="60" ry="14" fill="rgba(255,230,200,0.04)" />
        </g>
      </svg>

      {/* ── Falling petals ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none overflow-hidden"
      >
        {PETALS.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: p.left,
              top: "-24px",
              width: p.size,
              height: p.size,
              borderRadius: "50% 0 50% 0",
              background: p.color,
              opacity: 0,
              "--drift": p.drift,
              "--spin": p.spin,
              animation: `petalFall ${p.duration}s ${p.delay}s ease-in infinite`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ── Grass blades ── */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-[4] pointer-events-none"
        viewBox="0 0 1648 160"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: "clamp(80px, 12vw, 160px)" }}
      >
        {GRASS_BLADES.map((b) => (
          <path
            key={b.id}
            d={b.d}
            fill={b.fill}
            style={{
              transformOrigin: `${b.originX}px 160px`,
              "--lean": b.lean,
              animation: `grassSway ${b.duration}s ${b.delay}s ease-in-out infinite`,
            } as React.CSSProperties}
          />
        ))}
      </svg>
    </>
  );
}

/* ── Petal data ── */
const PETALS = [
  { id: 1,  left: "58%",  size: "10px", color: "rgba(180,80,160,0.55)",  drift: "40px",  spin: "320deg", duration: 14, delay: 0   },
  { id: 2,  left: "63%",  size: "7px",  color: "rgba(200,100,180,0.45)", drift: "-30px", spin: "200deg", duration: 18, delay: 2.5 },
  { id: 3,  left: "70%",  size: "12px", color: "rgba(160,60,140,0.5)",   drift: "55px",  spin: "280deg", duration: 16, delay: 5   },
  { id: 4,  left: "75%",  size: "8px",  color: "rgba(210,120,190,0.4)",  drift: "-20px", spin: "180deg", duration: 20, delay: 1   },
  { id: 5,  left: "80%",  size: "9px",  color: "rgba(190,90,170,0.5)",   drift: "35px",  spin: "240deg", duration: 15, delay: 7   },
  { id: 6,  left: "67%",  size: "6px",  color: "rgba(220,130,200,0.4)",  drift: "-45px", spin: "300deg", duration: 22, delay: 3   },
  { id: 7,  left: "85%",  size: "11px", color: "rgba(170,70,150,0.45)",  drift: "25px",  spin: "260deg", duration: 17, delay: 9   },
  { id: 8,  left: "55%",  size: "7px",  color: "rgba(200,110,180,0.4)",  drift: "50px",  spin: "190deg", duration: 19, delay: 4   },
  { id: 9,  left: "90%",  size: "8px",  color: "rgba(180,85,160,0.5)",   drift: "-35px", spin: "310deg", duration: 13, delay: 6   },
  { id: 10, left: "72%",  size: "10px", color: "rgba(215,125,195,0.38)", drift: "30px",  spin: "220deg", duration: 21, delay: 11  },
  { id: 11, left: "61%",  size: "6px",  color: "rgba(165,65,145,0.45)",  drift: "-25px", spin: "270deg", duration: 16, delay: 8   },
  { id: 12, left: "78%",  size: "9px",  color: "rgba(195,95,175,0.42)",  drift: "45px",  spin: "230deg", duration: 24, delay: 13  },
];

/* ── Grass blade data ── */
const GRASS_BLADES = [
  // right side — foreground flowers / grass area
  { id: 1,  d: "M900 160 C898 130, 892 110, 888 85 C892 108, 900 128, 902 160Z",  fill: "rgba(60,90,40,0.35)",   originX: 900, lean: "-2deg", duration: 4.2, delay: 0    },
  { id: 2,  d: "M930 160 C928 125, 920 100, 915 70 C922 98, 932 122, 934 160Z",   fill: "rgba(70,100,45,0.3)",   originX: 930, lean: "1deg",  duration: 3.8, delay: 0.4  },
  { id: 3,  d: "M960 160 C958 135, 952 115, 948 90 C954 112, 962 132, 964 160Z",  fill: "rgba(55,85,38,0.32)",   originX: 960, lean: "-1deg", duration: 4.6, delay: 0.8  },
  { id: 4,  d: "M990 160 C988 128, 980 105, 976 78 C983 103, 992 126, 994 160Z",  fill: "rgba(65,95,42,0.28)",   originX: 990, lean: "2deg",  duration: 3.5, delay: 0.2  },
  { id: 5,  d: "M1020 160 C1018 132, 1010 108, 1006 82 C1013 106, 1022 130, 1024 160Z", fill: "rgba(72,102,48,0.3)", originX: 1020, lean: "-2deg", duration: 4.0, delay: 1.0 },
  { id: 6,  d: "M1060 160 C1058 138, 1052 118, 1048 95 C1054 116, 1062 136, 1064 160Z", fill: "rgba(58,88,40,0.25)", originX: 1060, lean: "1deg",  duration: 4.8, delay: 0.6 },
  { id: 7,  d: "M1100 160 C1098 130, 1090 106, 1086 80 C1093 104, 1102 128, 1104 160Z", fill: "rgba(68,98,44,0.28)", originX: 1100, lean: "-1deg", duration: 3.9, delay: 1.4 },
  { id: 8,  d: "M1140 160 C1138 135, 1132 112, 1128 88 C1134 110, 1142 133, 1144 160Z", fill: "rgba(62,92,41,0.3)",  originX: 1140, lean: "2deg",  duration: 4.3, delay: 0.3 },
  { id: 9,  d: "M1180 160 C1178 128, 1170 104, 1166 78 C1173 102, 1182 126, 1184 160Z", fill: "rgba(75,105,50,0.25)", originX: 1180, lean: "-2deg", duration: 3.7, delay: 1.8 },
  { id: 10, d: "M1220 160 C1218 133, 1212 110, 1208 86 C1214 108, 1222 131, 1224 160Z", fill: "rgba(60,90,40,0.28)", originX: 1220, lean: "1deg",  duration: 4.5, delay: 0.9 },
  { id: 11, d: "M1260 160 C1258 136, 1252 114, 1248 90 C1254 112, 1262 134, 1264 160Z", fill: "rgba(70,100,46,0.22)", originX: 1260, lean: "-1deg", duration: 4.1, delay: 2.0 },
  { id: 12, d: "M1300 160 C1298 130, 1290 106, 1286 80 C1293 104, 1302 128, 1304 160Z", fill: "rgba(65,95,43,0.25)", originX: 1300, lean: "2deg",  duration: 3.6, delay: 0.5 },
  { id: 13, d: "M1340 160 C1338 134, 1332 112, 1328 88 C1334 110, 1342 132, 1344 160Z", fill: "rgba(58,88,39,0.2)",  originX: 1340, lean: "-2deg", duration: 4.7, delay: 1.2 },
  { id: 14, d: "M1380 160 C1378 128, 1370 104, 1366 78 C1373 102, 1382 126, 1384 160Z", fill: "rgba(72,102,47,0.22)", originX: 1380, lean: "1deg",  duration: 4.0, delay: 2.4 },
  { id: 15, d: "M1420 160 C1418 132, 1410 108, 1406 82 C1413 106, 1422 130, 1424 160Z", fill: "rgba(63,93,41,0.18)", originX: 1420, lean: "-1deg", duration: 3.8, delay: 0.7 },
  // a few on the far left edge too
  { id: 16, d: "M820 160 C818 136, 812 114, 808 90 C814 112, 822 134, 824 160Z",  fill: "rgba(60,90,40,0.2)",   originX: 820, lean: "1deg",  duration: 4.4, delay: 1.6  },
  { id: 17, d: "M850 160 C848 130, 840 106, 836 80 C843 104, 852 128, 854 160Z",  fill: "rgba(68,98,44,0.22)",  originX: 850, lean: "-2deg", duration: 3.9, delay: 2.2  },
];
