import HeroRobot from "@/components/HeroRobot";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 pt-28 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_20%,transparent_75%)]" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-10 items-center">
        <div className="text-center lg:text-left">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm font-medium text-white/80 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-verde opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-verde" />
            </span>
            Disponible para nuevos proyectos
          </span>

          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem] font-bold leading-[1.04] animate-fade-in-up [animation-delay:0.1s]">
            Construyo software que{" "}
            <span className="text-gradient">resuelve problemas reales</span>
          </h1>

          <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-white/65 leading-relaxed animate-fade-in-up [animation-delay:0.2s]">
            Full-stack developer especializado en automatización legal,
            inteligencia territorial e integración de IA. De la idea a
            producción, en producto que la gente realmente usa.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-fade-in-up [animation-delay:0.3s]">
            <a
              href="#proyectos"
              className="btn-gradient rounded-full px-7 py-3.5 font-semibold text-background"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 font-semibold text-white/90 hover:border-cyan/50 hover:text-cyan transition-colors"
            >
              Contactar
            </a>
          </div>
        </div>

        <div className="animate-fade-in-up [animation-delay:0.25s] order-first lg:order-last">
          <HeroRobot />
        </div>
      </div>
    </section>
  );
}
