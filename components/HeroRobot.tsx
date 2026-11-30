"use client";

import { useEffect, useRef, useState } from "react";

const LIGHT_RANGE_X = 46;
const LIGHT_RANGE_Y = 10;

export default function HeroRobot() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [active, setActive] = useState(false);
  const [light, setLight] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const el = wrapRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.36);
        const nx = Math.max(-1, Math.min(1, dx / (window.innerWidth / 2)));
        const ny = Math.max(-1, Math.min(1, dy / (window.innerHeight / 2)));
        setActive(true);
        setTilt({ rx: -ny * 7, ry: nx * 11 });
        setLight({ x: nx * LIGHT_RANGE_X, y: ny * LIGHT_RANGE_Y });
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-[260px] sm:w-[330px] lg:w-[390px]"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.22)_0%,rgba(14,165,233,0.08)_45%,transparent_70%)]" />

      <div className="motion-safe:animate-float">
        <div
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
            transformStyle: "preserve-3d",
          }}
        >
          <svg
            viewBox="0 0 320 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
          >
            <defs>
              <linearGradient id="andShell" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#3b4659" />
                <stop offset="42%" stopColor="#1a2130" />
                <stop offset="100%" stopColor="#080b12" />
              </linearGradient>
              <linearGradient id="andRim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="andGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0e1a2b" />
                <stop offset="100%" stopColor="#02050a" />
              </linearGradient>
              <linearGradient id="andShine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="andLight" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.2" />
                <stop offset="30%" stopColor="#00D9FF" />
                <stop offset="50%" stopColor="#e9feff" />
                <stop offset="70%" stopColor="#00D9FF" />
                <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="andRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0" />
                <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.35" />
              </linearGradient>
              <radialGradient id="andSheen" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
              <filter id="andGlow" x="-50%" y="-200%" width="200%" height="500%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g className="motion-safe:animate-spin-slow" style={{ transformOrigin: "160px 160px" }}>
              <circle cx="160" cy="160" r="152" stroke="url(#andRing)" strokeWidth="1" />
              <circle cx="160" cy="8" r="2.5" fill="#00D9FF" />
            </g>
            <g className="motion-safe:animate-spin-slower" style={{ transformOrigin: "160px 160px" }}>
              <circle cx="160" cy="160" r="134" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="2 7" />
            </g>

            <path
              d="M40 400 V372 C40 330 78 300 124 294 H196 C242 300 280 330 280 372 V400 Z"
              fill="url(#andShell)"
              stroke="url(#andRim)"
              strokeWidth="1.5"
            />
            <path d="M92 322 C108 312 124 306 138 304" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.2" />
            <path d="M228 322 C212 312 196 306 182 304" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.2" />
            <path d="M160 322 L182 346 L160 370 L138 346 Z" stroke="#00D9FF" strokeOpacity="0.3" strokeWidth="1.2" />
            <path
              d="M160 334 L171 346 L160 358 L149 346 Z"
              fill="#00D9FF"
              filter="url(#andGlow)"
              className="motion-safe:animate-breathe"
            />

            <rect x="136" y="244" width="48" height="54" rx="10" fill="#0c111a" stroke="#ffffff" strokeOpacity="0.06" />
            <path d="M139 258 H181 M139 270 H181 M139 282 H181" stroke="#00D9FF" strokeOpacity="0.22" strokeWidth="1" />

            <rect x="63" y="132" width="15" height="50" rx="7.5" fill="#0c111a" stroke="#00D9FF" strokeOpacity="0.35" />
            <rect x="242" y="132" width="15" height="50" rx="7.5" fill="#0c111a" stroke="#00D9FF" strokeOpacity="0.35" />
            <circle cx="70.5" cy="157" r="2.5" fill="#00D9FF" className="motion-safe:animate-breathe" />
            <circle cx="249.5" cy="157" r="2.5" fill="#00D9FF" className="motion-safe:animate-breathe" />

            <path
              d="M160 36 C214 36 244 74 244 128 V170 C244 214 218 248 184 260 C176 263 168 264 160 264 C152 264 144 263 136 260 C102 248 76 214 76 170 V128 C76 74 106 36 160 36 Z"
              fill="url(#andShell)"
              stroke="url(#andRim)"
              strokeWidth="2"
            />
            <ellipse cx="126" cy="76" rx="48" ry="24" fill="url(#andSheen)" transform="rotate(-24 126 76)" />
            <path d="M160 42 V100" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1" />
            <path d="M94 198 C106 224 122 241 142 249" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1.2" />
            <path d="M226 198 C214 224 198 241 178 249" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1.2" />

            <path
              d="M88 122 C88 110 98 104 110 104 H210 C222 104 232 110 232 122 V156 C232 170 222 178 208 178 H112 C98 178 88 170 88 156 Z"
              fill="url(#andGlass)"
              stroke="#00D9FF"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <path d="M104 141 H216" stroke="#00D9FF" strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" />

            <g
              className={active ? undefined : "motion-safe:animate-scan"}
              style={
                active
                  ? {
                      transform: `translate(${light.x}px, ${light.y}px)`,
                      transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }
                  : undefined
              }
            >
              <rect x="134" y="134" width="52" height="14" rx="7" fill="#00D9FF" opacity="0.5" filter="url(#andGlow)" />
              <rect x="137" y="137" width="46" height="8" rx="4" fill="url(#andLight)" />
            </g>

            <rect x="98" y="108" width="124" height="20" rx="10" fill="url(#andShine)" opacity="0.55" />
          </svg>
        </div>
      </div>
    </div>
  );
}
