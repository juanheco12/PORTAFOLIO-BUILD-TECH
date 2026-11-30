"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const WEEKS_PER_YEAR = 48;

function formatThousands(n: number) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function formatMoney(n: number) {
  if (n < 1_000_000) return `$${formatThousands(n)}`;
  const [int, dec] = (Math.round(n / 100_000) / 10).toFixed(1).split(".");
  return `$${formatThousands(Number(int))}${dec === "0" ? "" : `,${dec}`} M`;
}

function useAnimatedNumber(target: number, duration = 550) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const next = from + (target - from) * (1 - Math.pow(1 - t, 3));
      current.current = next;
      setValue(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

type SliderProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  hint?: string;
  onChange: (value: number) => void;
};

function Slider({ id, label, value, min, max, step, display, hint, onChange }: SliderProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-white/75">
          {label}
        </label>
        <span className="shrink-0 whitespace-nowrap text-base font-semibold tabular-nums text-cyan">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3"
        style={{ "--fill": `${fill}%` } as CSSProperties}
      />
      {hint && <p className="mt-2 text-xs text-white/40">{hint}</p>}
    </div>
  );
}

export default function SavingsCalculator() {
  const [hours, setHours] = useState(10);
  const [people, setPeople] = useState(2);
  const [cost, setCost] = useState(25_000);
  const [automation, setAutomation] = useState(70);

  const manualHours = hours * people * WEEKS_PER_YEAR;
  const savedHours = manualHours * (automation / 100);
  const savedMoney = savedHours * cost;
  const savedDays = savedHours / 8;

  const animHours = useAnimatedNumber(savedHours);
  const animMoney = useAnimatedNumber(savedMoney);
  const animDays = useAnimatedNumber(savedDays);

  function handleCta() {
    const who = people === 1 ? "una persona" : `${people} personas`;
    const message = `Hola Juan, usé la calculadora de tu página. Hoy dedicamos unas ${hours} horas a la semana entre ${who} a tareas repetitivas (unas ${formatThousands(manualHours)} horas al año). Me interesa automatizar ese proceso, ¿lo conversamos?`;
    window.dispatchEvent(new CustomEvent("prefill-contact", { detail: message }));
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="calculadora" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow eyebrow-center">Calculadora</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight">
            ¿Cuánto te cuesta hacerlo <span className="text-gradient">a mano</span>?
          </h2>
          <p className="mt-4 text-white/60">
            Mueve los valores y mira cuánto tiempo y dinero recuperas
            automatizando las tareas repetitivas de tu equipo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="card-glow rounded-3xl bg-white/[0.03] p-7 sm:p-9 flex flex-col">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <circle cx="12" cy="13" r="8" />
                  <path d="M12 9v4l2.5 2.5M9 2h6" />
                </svg>
              </span>
              <div>
                <p className="font-semibold">Tu operación hoy</p>
                <p className="text-sm text-white/50">Ajusta los valores a tu caso real</p>
              </div>
            </div>

            <div className="mt-9 flex flex-1 flex-col justify-between gap-8">
              <Slider
                id="calc-hours"
                label="Horas a la semana en tareas repetitivas"
                value={hours}
                min={1}
                max={40}
                step={1}
                display={`${hours} h`}
                onChange={setHours}
              />
              <Slider
                id="calc-people"
                label="Personas que hacen esa tarea"
                value={people}
                min={1}
                max={20}
                step={1}
                display={`${people}`}
                onChange={setPeople}
              />
              <Slider
                id="calc-cost"
                label="Costo por hora de cada persona"
                value={cost}
                min={10_000}
                max={150_000}
                step={5_000}
                display={`${formatMoney(cost)} COP`}
                onChange={setCost}
              />
              <Slider
                id="calc-automation"
                label="Porcentaje que se puede automatizar"
                value={automation}
                min={30}
                max={95}
                step={5}
                display={`${automation}%`}
                hint="Referencia real: en CatIA un documento pasó de 45 a 2 minutos (≈95 %)."
                onChange={setAutomation}
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-cyan/25 bg-gradient-to-br from-cyan/[0.12] via-azul/[0.05] to-transparent p-7 sm:p-9 flex flex-col">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan/20 blur-[90px]" />

            <p className="text-sm font-medium text-white/60">Tiempo que recuperas al año</p>
            <p className="mt-2 flex items-baseline gap-3 font-bold" aria-live="polite">
              <span className="text-6xl sm:text-7xl text-white">{formatThousands(animHours)}</span>
              <span className="text-2xl text-white/50">horas</span>
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-background/40 p-4">
                <p className="text-xs text-white/50">Ahorro estimado</p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold text-gradient">
                  {formatMoney(animMoney)}
                </p>
                <p className="mt-1 text-xs text-white/40">COP al año</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-background/40 p-4">
                <p className="text-xs text-white/50">Jornadas recuperadas</p>
                <p className="mt-1 text-2xl sm:text-3xl font-bold text-verde">
                  {formatThousands(animDays)}
                </p>
                <p className="mt-1 text-xs text-white/40">días de 8 horas</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div>
                <div className="flex justify-between text-xs text-white/50">
                  <span>Hoy, a mano</span>
                  <span className="tabular-nums">{formatThousands(manualHours)} h/año</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-white/15" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-white/50">
                  <span>Con automatización</span>
                  <span className="tabular-nums">{formatThousands(manualHours - savedHours)} h/año</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan to-azul transition-[width] duration-500 ease-out"
                    style={{ width: `${100 - automation}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCta}
              className="btn-gradient group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-background"
            >
              Quiero recuperar ese tiempo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
            <p className="mt-3 text-center text-xs text-white/35">
              Estimación orientativa con {WEEKS_PER_YEAR} semanas laborales al año. El ahorro real depende de cada proceso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
