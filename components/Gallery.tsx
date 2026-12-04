"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { RoomImage } from "@/lib/rooms";

export function Gallery({ images, name }: { images: RoomImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-shell md:aspect-[16/10]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.src}
            initial={reduce ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority={active === 0}
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
              aria-label={`Previous photo of ${name}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-cream/90 p-3 text-ink transition-colors hover:bg-cream"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M10 2 4 8l6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setActive((i) => (i + 1) % images.length)}
              aria-label={`Next photo of ${name}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-cream/90 p-3 text-ink transition-colors hover:bg-cream"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="m6 2 6 6-6 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${name}`}
              aria-pressed={i === active}
              className={`relative aspect-[4/3] overflow-hidden transition-opacity ${
                i === active ? "ring-2 ring-gold-deep ring-offset-2 ring-offset-cream" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="15vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
