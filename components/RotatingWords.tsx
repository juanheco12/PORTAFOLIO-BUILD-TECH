"use client";

import { useEffect, useState } from "react";

export default function RotatingWords({
  words,
  interval = 2800,
}: {
  words: string[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const prev = (index - 1 + words.length) % words.length;

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      {/* All phrases share one grid cell so the heading keeps the height of the longest one. */}
      <span aria-hidden="true" className="grid">
        {words.map((word, i) => (
          <span
            key={word}
            className={`col-start-1 row-start-1 text-gradient pb-1 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              i === index
                ? "opacity-100 translate-y-0 blur-0"
                : i === prev
                  ? "opacity-0 -translate-y-4 blur-sm"
                  : "opacity-0 translate-y-4 blur-sm"
            }`}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
