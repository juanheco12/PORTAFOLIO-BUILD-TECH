import HeroRobot from "@/components/HeroRobot";
import RotatingWords from "@/components/RotatingWords";

const phrases = [
  "resuelve problemas reales",
  "automatiza el trabajo manual",
  "convierte días en minutos",
  "tu equipo sí va a usar",
];

const sectors = ["Catastro", "Retail", "Logística", "Barberías", "Contabilidad"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 pt-28 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_20%,transparent_75%)]" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-10 items-center">
        <div className="text-center lg:text-left">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm font-medium text-white/80 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-verde opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-verde" />
            </span>
            Disponible para nuevos proyectos
          </span>

          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[3.4rem] xl:text-[3.75rem] font-bold leading-[1.06] animate-fade-in-up [animation-delay:0.1s]">
            Construyo software que{" "}
            <RotatingWords words={phrases} />
          </h1>

          <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-white/65 leading-relaxed animate-fade-in-up [animation-delay:0.2s]">
            Full-stack developer especializado en automatización legal,
            inteligencia territorial e integración de IA. De la idea a
            producción, en producto que la gente realmente usa.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-fade-in-up [animation-delay:0.3s]">
            <a
              href="#calculadora"
              className="btn-gradient group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-background"
            >
              Calcula cuánto ahorras
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#proyectos"
              className="rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 font-semibold text-white/90 hover:border-cyan/50 hover:text-cyan transition-colors"
            >
              Ver proyectos
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-2 animate-fade-in-up [animation-delay:0.4s]">
            <span className="mr-1 text-xs font-medium uppercase tracking-[0.16em] text-white/40">
              Software para
            </span>
            {sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs font-medium text-white/60"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        <div className="animate-fade-in-up [animation-delay:0.25s] order-first lg:order-last">
          <HeroRobot />
        </div>
      </div>
    </section>
  );
}
