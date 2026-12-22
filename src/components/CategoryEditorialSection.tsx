"use client";

import Image from "next/image";
import type { WishlistCategory, WishlistPhoto } from "@/data/wishlist";
import { RevealOnScroll } from "./RevealOnScroll";

interface CategoryEditorialSectionProps {
  category: WishlistCategory;
  onOpenPhoto: (sectionTitle: string, photos: WishlistPhoto[], index: number) => void;
}

interface PhotoFrameProps {
  photo: WishlistPhoto;
  index: number;
  aspectClass: string;
  featured?: boolean;
  badgeText?: string;
  sizes: string;
  onSelect: () => void;
}

function PhotoFrame({
  photo,
  aspectClass,
  featured = false,
  badgeText,
  sizes,
  onSelect,
}: PhotoFrameProps) {
  const isLightCutout = photo.fit === "contain";
  const isDarkCutout = photo.fit === "contain-dark";

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Enlarge photograph: ${photo.title}`}
        className={`relative w-full cursor-pointer overflow-hidden text-left transition-all duration-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C0C0C0] ${aspectClass} ${
          isDarkCutout
            ? "bg-[radial-gradient(circle_at_50%_45%,rgba(192,192,192,0.12)_0%,rgba(20,18,19,0.96)_62%,#090909_100%)]"
            : "bg-[#090909]/85"
        } ${
          featured ? "silver-frame-featured" : "silver-frame hover:border-[#C0C0C0]/55"
        }`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            isLightCutout
              ? "object-contain bg-[#F2ECEB]/[0.94] p-6 sm:p-9"
              : isDarkCutout
                ? "object-contain p-6 sm:p-9"
                : "object-cover object-center"
          }`}
        />

        {/* Delicate subtle dark scrim on hover (not bright overlays) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#090909]/0 transition-colors duration-500 group-hover:bg-[#090909]/18"
        />

        {badgeText && (
          <span className="absolute top-3.5 left-3.5 border border-[#C0C0C0]/45 bg-[#481B2A]/95 px-3 py-1 text-[9px] tracking-[0.28em] text-[#F2ECEB] uppercase backdrop-blur-sm">
            {badgeText}
          </span>
        )}

        {/* Quiet view indicator appearing on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 border border-[#C0C0C0]/35 bg-[#090909]/80 px-2.5 py-1 text-[9px] tracking-[0.24em] text-[#F2ECEB] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          View
        </span>
      </button>

      <figcaption className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <p className="font-editorial text-lg leading-snug tracking-[0.02em] text-[#F2ECEB]/95">
            {photo.title}
          </p>
          {photo.material && (
            <p className="mt-0.5 text-[9px] tracking-[0.24em] text-[#C0C0C0]/80 uppercase">
              {photo.material}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

export function CategoryEditorialSection({
  category,
  onOpenPhoto,
}: CategoryEditorialSectionProps) {
  const photos = category.photos;

  const renderCollage = () => {
    switch (category.layout) {
      case "swan-spotlight": {
        const [hero, sideOne, sideTwo, ...bottomRow] = photos;
        const sidePhotos = [sideOne, sideTwo].filter(
          (p): p is WishlistPhoto => Boolean(p)
        );
        return (
          <div className="space-y-12 lg:space-y-14">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Prominent museum-framed Swarovski Swan centerpiece */}
              {hero && (
                <RevealOnScroll className="lg:col-span-7">
                  <PhotoFrame
                    photo={hero}
                    index={0}
                    aspectClass="aspect-[4/5] sm:aspect-[5/6]"
                    featured
                    badgeText="Signature Wish"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 0)}
                  />
                  <div className="mt-5 border-l border-[#481B2A] pl-4">
                    <p className="font-editorial text-lg italic text-[#C0C0C0]">
                      My strongest preference — the iconic silver-tone Swarovski Swan
                      necklace, suspended in clear pavé crystal.
                    </p>
                  </div>
                </RevealOnScroll>
              )}

              {/* Balanced 2-piece right editorial stack */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-10 lg:pt-8">
                {sidePhotos.map((photo, idx) => (
                  <RevealOnScroll
                    key={photo.src}
                    delayMs={(idx + 1) * 90}
                    className={idx === 1 ? "lg:ml-6" : ""}
                  >
                    <PhotoFrame
                      photo={photo}
                      index={idx + 1}
                      aspectClass={idx === 0 ? "aspect-[4/3]" : "aspect-square"}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 34vw"
                      onSelect={() => onOpenPhoto(category.title, photos, idx + 1)}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            {/* Asymmetrical bottom pair for remaining crystal pieces */}
            {bottomRow.length > 0 && (
              <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                {bottomRow.map((photo, idx) => (
                  <RevealOnScroll
                    key={photo.src}
                    delayMs={(idx + 3) * 80}
                    className={
                      idx === 0
                        ? "lg:col-span-6 lg:mt-4"
                        : "lg:col-span-5 lg:col-start-8"
                    }
                  >
                    <PhotoFrame
                      photo={photo}
                      index={idx + 3}
                      aspectClass={idx === 0 ? "aspect-[4/3]" : "aspect-square"}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 42vw"
                      onSelect={() => onOpenPhoto(category.title, photos, idx + 3)}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            )}
          </div>
        );
      }

      case "editorial-lead-left": {
        const [p0, p1, p2, p3] = photos;
        return (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-8 lg:col-span-7">
              {p0 && (
                <RevealOnScroll>
                  <PhotoFrame
                    photo={p0}
                    index={0}
                    aspectClass="aspect-[4/3] sm:aspect-[5/4]"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 0)}
                  />
                </RevealOnScroll>
              )}
              {p3 && (
                <RevealOnScroll delayMs={180} className="sm:w-4/5 lg:ml-14">
                  <PhotoFrame
                    photo={p3}
                    index={3}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1024px) 90vw, 44vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 3)}
                  />
                </RevealOnScroll>
              )}
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:pt-14">
              {p1 && (
                <RevealOnScroll delayMs={90}>
                  <PhotoFrame
                    photo={p1}
                    index={1}
                    aspectClass="aspect-[3/4]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 36vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 1)}
                  />
                </RevealOnScroll>
              )}
              {p2 && (
                <RevealOnScroll delayMs={150} className="lg:mr-10">
                  <PhotoFrame
                    photo={p2}
                    index={2}
                    aspectClass="aspect-square"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 32vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 2)}
                  />
                </RevealOnScroll>
              )}
            </div>
          </div>
        );
      }

      case "editorial-staggered": {
        return (
          <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-9">
            {photos.map((photo, idx) => {
              const spanClasses = [
                "lg:col-span-4 lg:mt-12",
                "lg:col-span-5",
                "lg:col-span-3 lg:mt-24",
                "lg:col-span-6 lg:col-start-4 lg:-mt-4",
              ];
              const aspectClasses = [
                "aspect-[3/4]",
                "aspect-[4/5]",
                "aspect-[3/4]",
                "aspect-[16/10]",
              ];
              return (
                <RevealOnScroll
                  key={photo.src}
                  delayMs={idx * 80}
                  className={spanClasses[idx] ?? "lg:col-span-4"}
                >
                  <PhotoFrame
                    photo={photo}
                    index={idx}
                    aspectClass={aspectClasses[idx] ?? "aspect-[4/5]"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 40vw"
                    onSelect={() => onOpenPhoto(category.title, photos, idx)}
                  />
                </RevealOnScroll>
              );
            })}
          </div>
        );
      }

      case "editorial-books-spread": {
        return (
          <div className="space-y-12">
            {/* Asymmetrical moody library spread */}
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
              {photos.map((photo, idx) => {
                const spanClasses = [
                  "md:col-span-7",
                  "md:col-span-5 md:mt-14",
                  "md:col-span-6 md:col-start-3 md:-mt-6",
                ];
                const aspectClasses = [
                  "aspect-[16/10]",
                  "aspect-[3/4]",
                  "aspect-[16/11]",
                ];
                return (
                  <RevealOnScroll
                    key={photo.src}
                    delayMs={idx * 90}
                    className={spanClasses[idx] ?? "md:col-span-4"}
                  >
                    <PhotoFrame
                      photo={photo}
                      index={idx}
                      aspectClass={aspectClasses[idx] ?? "aspect-[4/3]"}
                      sizes="(max-width: 768px) 100vw, 52vw"
                      onSelect={() => onOpenPhoto(category.title, photos, idx)}
                    />
                  </RevealOnScroll>
                );
              })}
            </div>

            {/* Genres editorial index */}
            {category.tags && category.tags.length > 0 && (
              <RevealOnScroll className="mx-auto max-w-4xl border-t border-b border-[#C0C0C0]/20 bg-[#090909]/65 px-6 py-8 backdrop-blur-[2px] sm:px-10">
                <p className="mb-5 text-center text-[10px] tracking-[0.32em] text-[#C0C0C0] uppercase">
                  Genres I Love Exploring
                </p>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-center sm:grid-cols-3 md:grid-cols-5">
                  {category.tags.map((genre) => (
                    <li
                      key={genre}
                      className="font-editorial text-base tracking-[0.02em] text-[#F2ECEB]/90 italic"
                    >
                      {genre}
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            )}

            {/* Verbatim second quote */}
            {category.secondaryQuote && (
              <RevealOnScroll className="text-center">
                <p className="mx-auto max-w-xl font-editorial text-xl font-light italic text-[#C0C0C0] sm:text-2xl">
                  “{category.secondaryQuote}”
                </p>
              </RevealOnScroll>
            )}
          </div>
        );
      }

      case "editorial-dji": {
        const [lead, ...others] = photos;
        return (
          <div className="space-y-10">
            {/* Allowed DJI models strip */}
            {category.tags && (
              <RevealOnScroll className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-b border-[#C0C0C0]/20 bg-[#090909]/60 px-5 py-3.5 text-[10px] tracking-[0.28em] text-[#C0C0C0] uppercase">
                <span className="text-[#F2ECEB]">DJI Only</span>
                <span className="h-1 w-1 rotate-45 bg-[#481B2A]" />
                {category.tags.map((model) => (
                  <span key={model}>{model}</span>
                ))}
              </RevealOnScroll>
            )}

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {lead && (
                <RevealOnScroll className="lg:col-span-7">
                  <PhotoFrame
                    photo={lead}
                    index={0}
                    aspectClass="aspect-[16/10]"
                    featured
                    badgeText="Authentic DJI"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 0)}
                  />
                </RevealOnScroll>
              )}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {others.slice(0, 2).map((photo, idx) => (
                  <RevealOnScroll key={photo.src} delayMs={(idx + 1) * 90}>
                    <PhotoFrame
                      photo={photo}
                      index={idx + 1}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 38vw"
                      onSelect={() => onOpenPhoto(category.title, photos, idx + 1)}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            {others[2] && (
              <RevealOnScroll delayMs={180} className="mx-auto max-w-2xl">
                <PhotoFrame
                  photo={others[2]}
                  index={3}
                  aspectClass="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 680px"
                  onSelect={() => onOpenPhoto(category.title, photos, 3)}
                />
              </RevealOnScroll>
            )}
          </div>
        );
      }

      case "editorial-lead-right": {
        const [p0, p1, p2, p3] = photos;
        return (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:order-1 lg:col-span-5 lg:grid-cols-1 lg:pt-12">
              {p1 && (
                <RevealOnScroll delayMs={80}>
                  <PhotoFrame
                    photo={p1}
                    index={1}
                    aspectClass="aspect-[4/5]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 36vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 1)}
                  />
                </RevealOnScroll>
              )}
              {p2 && (
                <RevealOnScroll delayMs={140} className="lg:ml-8">
                  <PhotoFrame
                    photo={p2}
                    index={2}
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 32vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 2)}
                  />
                </RevealOnScroll>
              )}
            </div>
            <div className="order-1 space-y-8 lg:order-2 lg:col-span-7">
              {p0 && (
                <RevealOnScroll>
                  <PhotoFrame
                    photo={p0}
                    index={0}
                    aspectClass="aspect-[4/5] sm:aspect-[5/4]"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 0)}
                  />
                </RevealOnScroll>
              )}
              {p3 && (
                <RevealOnScroll delayMs={180} className="sm:w-4/5 lg:mr-14">
                  <PhotoFrame
                    photo={p3}
                    index={3}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1024px) 90vw, 44vw"
                    onSelect={() => onOpenPhoto(category.title, photos, 3)}
                  />
                </RevealOnScroll>
              )}
            </div>
          </div>
        );
      }

      case "editorial-trio": {
        return (
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-9">
            {photos.map((photo, idx) => {
              const spanClasses = [
                "md:col-span-6",
                "md:col-span-6 md:mt-16",
                "md:col-span-7 md:col-start-3 md:-mt-4",
              ];
              const aspectClasses = [
                "aspect-[4/3]",
                "aspect-[4/5]",
                "aspect-[16/10]",
              ];
              return (
                <RevealOnScroll
                  key={photo.src}
                  delayMs={idx * 90}
                  className={spanClasses[idx] ?? "md:col-span-4"}
                >
                  <PhotoFrame
                    photo={photo}
                    index={idx}
                    aspectClass={aspectClasses[idx] ?? "aspect-[4/3]"}
                    sizes="(max-width: 768px) 100vw, 48vw"
                    onSelect={() => onOpenPhoto(category.title, photos, idx)}
                  />
                </RevealOnScroll>
              );
            })}
          </div>
        );
      }
    }
  };

  return (
    <section
      id={category.id}
      className="relative scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Optional shared silver-only jewellery allergy note at start of jewellery chapter */}
        {category.showJewelleryNote && (
          <RevealOnScroll className="mb-16 border border-[#C0C0C0]/25 bg-[#090909]/76 px-6 py-5 backdrop-blur-xs sm:mb-20 sm:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#481B2A] ring-1 ring-[#C0C0C0]/50" />
                <p className="text-[10px] tracking-[0.3em] text-[#F2ECEB] uppercase">
                  Silver &amp; White-Silver Tone Only
                </p>
              </div>
              <p className="max-w-xl text-xs leading-relaxed text-[#C0C0C0]/90">
                Due to metal sensitivity, only silver or white-silver tone jewellery
                is preferred — no yellow gold or rose gold. Where possible, sterling
                silver 925 or hypoallergenic finishes are ideal.
              </p>
            </div>
          </RevealOnScroll>
        )}

        {/* Section Editorial Header */}
        <RevealOnScroll className="mb-12 sm:mb-16">
          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-[0.32em] text-[#C0C0C0] uppercase">
              Category {category.number}
            </span>
            <span className="h-[1px] w-14 bg-[#481B2A]" />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] font-normal tracking-[0.06em] text-[#F2ECEB] uppercase">
                {category.title}
              </h2>
              <p className="mt-3 font-editorial text-xl font-light italic tracking-[0.03em] text-[#C0C0C0] sm:text-2xl">
                “{category.caption}”
              </p>
            </div>
            <p className="max-w-sm border-l border-[#C0C0C0]/25 pl-4 text-xs leading-[1.8] tracking-[0.02em] text-[#F2ECEB]/80 sm:text-[13px]">
              {category.description}
            </p>
          </div>

          {/* Subtle divider rule */}
          <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-[#C0C0C0]/30 via-[#481B2A]/70 to-transparent" />
        </RevealOnScroll>

        {/* Asymmetrical Editorial Collage */}
        {renderCollage()}

        {/* Optional concise editorial footer note per category (e.g., jewellery examples) */}
        {category.subnote && (
          <RevealOnScroll className="mt-10 flex items-center gap-3 text-[11px] tracking-[0.14em] text-[#C0C0C0]/75">
            <span className="h-[1px] w-8 bg-[#481B2A]" />
            <span>{category.subnote}</span>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
