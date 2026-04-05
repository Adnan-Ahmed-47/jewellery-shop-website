"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type GalleryItem = {
  thumb: string;
  full: string;
  alt: string;
  ariaLabel: string;
};

export default function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
    window.setTimeout(() => setActive(null), 350);
  }, []);

  const openAt = useCallback((item: GalleryItem) => {
    setActive(item);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsOpen(true));
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item) => (
          <button
            key={item.full}
            type="button"
            className="gallery-item reveal-item"
            aria-label={item.ariaLabel}
            onClick={() => openAt(item)}
          >
            <Image
              src={item.thumb}
              alt=""
              width={600}
              height={600}
              sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>

      {active && (
        <div
          className={`lightbox${isOpen ? " is-open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button type="button" className="lightbox-close" aria-label="Close" onClick={close}>
            &times;
          </button>
          <Image
            src={active.full}
            alt={active.alt}
            className="lightbox-img"
            width={1200}
            height={1200}
            sizes="92vw"
          />
        </div>
      )}
    </>
  );
}
