"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 43, suffix: "x", label: "Más rápido en generación de documentos" },
  { value: 15, suffix: "x", label: "Reducción en tiempo de investigación de campo" },
  { value: 100, suffix: "%", label: "Procesos digitalizados y sin papel" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // Server render shows the final number so it is correct without JS.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setDisplay(0);
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1500;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <p ref={ref} className="text-5xl sm:text-6xl font-bold text-gradient">
      {display}
      {suffix}
    </p>
  );
}

export default function Stats() {
  return (
    <section className="px-6 py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="card-glow rounded-2xl bg-white/[0.02] py-10 px-6 text-center">
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 text-sm text-white/60">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
