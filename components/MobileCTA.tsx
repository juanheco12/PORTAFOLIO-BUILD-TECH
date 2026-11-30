"use client";

import { useEffect, useState } from "react";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Sections that already have their own CTA hide the floating one.
    const inView = new Set<Element>();
    const update = () =>
      setVisible(window.scrollY > window.innerHeight * 0.8 && inView.size === 0);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target);
          else inView.delete(entry.target);
        }
        update();
      },
      { threshold: 0.1 }
    );
    for (const id of ["calculadora", "contacto"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-4 bottom-4 z-40 md:hidden transition-all duration-300 ease-out ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <a
        href="#contacto"
        tabIndex={visible ? 0 : -1}
        className="btn-gradient flex items-center justify-between rounded-full py-2.5 pl-6 pr-2.5 font-semibold text-background shadow-[0_12px_40px_-10px_rgba(0,217,255,0.7)]"
      >
        ¿Tienes un proyecto? Hablemos
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/15">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>
      </a>
    </div>
  );
}
