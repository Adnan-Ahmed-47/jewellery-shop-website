"use client";

import { useEffect, useRef } from "react";

export default function ParticlesBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const count = window.innerWidth < 768 ? 18 : 36;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const size = 3 + Math.random() * 8;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
      p.style.setProperty("--dy", `${(Math.random() - 0.5) * 160 - 40}px`);
      p.style.animationDuration = `${18 + Math.random() * 22}s`;
      p.style.animationDelay = `${-Math.random() * 20}s`;
      frag.appendChild(p);
    }

    el.appendChild(frag);
    return () => {
      el.replaceChildren();
    };
  }, []);

  return <div ref={ref} className="particles" aria-hidden />;
}
