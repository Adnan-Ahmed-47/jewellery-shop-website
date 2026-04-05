"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

const HERO_SRC =
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1920&q=85";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const y = window.scrollY * 0.35;
      el.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-parallax" ref={parallaxRef}>
        <Image
          src={HERO_SRC}
          alt="Elegant bridal gold necklace set"
          className="hero-bg-img"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline animate-hero" style={{ "--d": "0.1s" } as CSSProperties}>
          Timeless Elegance. Crafted in Gold.
        </p>
        <h1 className="hero-title animate-hero" style={{ "--d": "0.25s" } as CSSProperties}>
          Discover Luxury That Lasts Forever
        </h1>
        <p className="hero-sub animate-hero" style={{ "--d": "0.4s" } as CSSProperties}>
          Exquisite Gold, Bridal &amp; Silver Collections Designed for Every Special Moment.
        </p>
        <div className="hero-cta animate-hero" style={{ "--d": "0.55s" } as CSSProperties}>
          <a href="#collections" className="btn btn-primary">
            Explore Collection
          </a>
          <a
            href="https://wa.me/919010776073"
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}
