"use client";

import Image from "next/image";
import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { WishlistPhoto } from "@/data/wishlist";

interface LightboxModalProps {
  photos: WishlistPhoto[];
  currentIndex: number | null;
  sectionTitle: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  sectionTitle,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !activePhoto || currentIndex === null) return null;

  const formattedIndex = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(photos.length).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${sectionTitle} — ${activePhoto.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/94 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="fixed inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#C0C0C0]/15 bg-[#090909]/80 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-[10px] tracking-[0.28em] text-[#C0C0C0] uppercase">
            {sectionTitle}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[11px] tracking-[0.24em] text-[#777174]">
            {formattedIndex} / {formattedTotal}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="flex h-9 w-9 items-center justify-center border border-[#C0C0C0]/30 text-[#F2ECEB] transition-colors hover:border-[#F2ECEB] hover:bg-[#481B2A]/40"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Prev button */}
      {photos.length > 1 && (
        <button
          type="button"
          aria-label="Previous photograph"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex - 1 + photos.length) % photos.length);
          }}
          className="fixed top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C0C0C0]/25 bg-[#090909]/70 text-[#F2ECEB] transition-colors hover:border-[#C0C0C0] hover:bg-[#481B2A]/50 sm:left-6"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.4]" />
        </button>
      )}

      {/* Next button */}
      {photos.length > 1 && (
        <button
          type="button"
          aria-label="Next photograph"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex + 1) % photos.length);
          }}
          className="fixed top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C0C0C0]/25 bg-[#090909]/70 text-[#F2ECEB] transition-colors hover:border-[#C0C0C0] hover:bg-[#481B2A]/50 sm:right-6"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.4]" />
        </button>
      )}

      {/* Main photograph & caption */}
      <figure
        className="flex max-h-[82vh] w-full max-w-4xl flex-col items-center pt-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[58vh] w-full border border-[#C0C0C0]/25 bg-[#090909] sm:h-[66vh]">
          <Image
            src={activePhoto.src}
            alt={activePhoto.alt}
            fill
            sizes="(max-width: 768px) 92vw, 900px"
            className="object-contain p-2 sm:p-4"
            priority
          />
        </div>
        <figcaption className="mt-5 max-w-xl text-center">
          <p className="font-editorial text-xl tracking-wide text-[#F2ECEB] sm:text-2xl">
            {activePhoto.title}
          </p>
          {activePhoto.material && (
            <p className="mt-1.5 text-[10px] tracking-[0.26em] text-[#C0C0C0] uppercase">
              {activePhoto.material}
            </p>
          )}
          {activePhoto.note && (
            <p className="mt-2 text-xs leading-relaxed text-[#777174]">
              {activePhoto.note}
            </p>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
