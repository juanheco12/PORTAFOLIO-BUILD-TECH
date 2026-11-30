const rowA = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "FastAPI",
  "Python",
  "Electron",
  "Playwright",
];

const rowB = [
  "PostgreSQL",
  "PostGIS",
  "Prisma",
  "Supabase",
  "Claude AI",
  "OpenCV",
  "YOLO",
  "QGIS",
  "Vercel",
  "PWA",
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      {/* Two identical lists translating together make the loop seamless. */}
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 items-center gap-3 pr-3 motion-safe:animate-marquee group-hover:[animation-play-state:paused] ${
            reverse ? "[animation-direction:reverse]" : ""
          }`}
        >
          {items.map((tech) => (
            <li
              key={tech}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-sm font-medium text-white/65"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-cyan to-azul" />
              {tech}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="py-12" aria-label="Tecnologías con las que construyo">
      <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/40">
        Tecnologías con las que construyo
      </p>
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <MarqueeRow items={rowA} />
        <MarqueeRow items={rowB} reverse />
      </div>
    </section>
  );
}
