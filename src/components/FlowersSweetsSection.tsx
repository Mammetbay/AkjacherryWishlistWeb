"use client";

import Image from "next/image";
import { FLOWERS_SWEETS_SECTION, type WishlistPhoto } from "@/data/wishlist";
import { RevealOnScroll } from "./RevealOnScroll";

interface FlowersSweetsSectionProps {
  onOpenPhoto: (sectionTitle: string, photos: WishlistPhoto[], index: number) => void;
}

export function FlowersSweetsSection({ onOpenPhoto }: FlowersSweetsSectionProps) {
  const { title, eyebrow, caption, note, photos } = FLOWERS_SWEETS_SECTION;

  const layouts = [
    { span: "md:col-span-5 md:row-span-2", aspect: "aspect-[3/4] md:aspect-[4/5]" },
    { span: "md:col-span-4", aspect: "aspect-[4/3]" },
    { span: "md:col-span-3 md:mt-6", aspect: "aspect-[3/4]" },
    { span: "md:col-span-3", aspect: "aspect-square" },
    { span: "md:col-span-4", aspect: "aspect-[4/3]" },
  ];

  return (
    <section
      id="flowers"
      className="relative scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Decorative wine & silver interlude divider */}
        <RevealOnScroll className="mb-14 text-center sm:mb-18">
          <div className="mx-auto mb-8 flex max-w-md items-center gap-4">
            <span className="h-[1px] flex-1 bg-[#C0C0C0]/25" />
            <span className="h-2 w-2 rotate-45 border border-[#C0C0C0]/60 bg-[#481B2A]" />
            <span className="h-[1px] flex-1 bg-[#C0C0C0]/25" />
          </div>

          <p className="text-[10px] tracking-[0.34em] text-[#C0C0C0] uppercase">
            {eyebrow}
          </p>

          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.06] font-normal tracking-[0.06em] text-[#F2ECEB] uppercase">
            {title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-editorial text-xl font-light italic text-[#F2ECEB]/90 sm:text-2xl">
            “{caption}”
          </p>

          <p className="mx-auto mt-3 max-w-md text-[11px] tracking-[0.12em] text-[#C0C0C0]/75">
            {note}
          </p>
        </RevealOnScroll>

        {/* Romantic asymmetrical collage */}
        <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
          {photos.map((photo, idx) => {
            const cfg = layouts[idx] ?? { span: "md:col-span-4", aspect: "aspect-[4/3]" };
            return (
              <RevealOnScroll key={photo.src} delayMs={idx * 70} className={cfg.span}>
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(title, photos, idx)}
                    aria-label={`Enlarge photograph: ${photo.title}`}
                    className={`silver-frame relative w-full cursor-pointer overflow-hidden bg-[#090909]/85 transition-all duration-700 hover:border-[#C0C0C0]/55 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0C0C0] ${cfg.aspect}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 38vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#35131E]/10 transition-colors duration-500 group-hover:bg-[#090909]/18"
                    />
                  </button>
                  <figcaption className="mt-2.5 font-editorial text-base italic tracking-[0.03em] text-[#F2ECEB]/90">
                    {photo.title}
                  </figcaption>
                </figure>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
