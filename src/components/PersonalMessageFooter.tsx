import { PERSONAL_MESSAGE_PARAGRAPHS } from "@/data/wishlist";
import { RevealOnScroll } from "./RevealOnScroll";

export function PersonalMessageFooter() {
  return (
    <footer
      id="note"
      className="relative px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24"
    >
      <RevealOnScroll className="mx-auto max-w-2xl">
        <div className="relative border border-[#C0C0C0]/25 bg-[#090909]/80 px-7 py-14 text-center shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)] backdrop-blur-sm sm:px-14 sm:py-20">
          {/* Decorative top burgundy rule & diamond */}
          <div className="mx-auto mb-10 flex max-w-xs items-center gap-4">
            <span className="h-[1px] flex-1 bg-[#481B2A]" />
            <span className="h-2 w-2 rotate-45 border border-[#C0C0C0]/60 bg-[#481B2A]" />
            <span className="h-[1px] flex-1 bg-[#481B2A]" />
          </div>

          <p className="mb-8 text-[10px] tracking-[0.34em] text-[#C0C0C0] uppercase">
            A Personal Note
          </p>

          <div className="space-y-5 font-editorial text-lg leading-[1.7] font-light text-[#F2ECEB]/92 italic sm:text-[21px]">
            {PERSONAL_MESSAGE_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>
                {index === 0 ? `“${paragraph}` : paragraph}
                {index === PERSONAL_MESSAGE_PARAGRAPHS.length - 1 ? "”" : ""}
              </p>
            ))}
          </div>

          {/* Signature */}
          <div className="mt-12 flex flex-col items-center">
            <span className="mb-6 block h-8 w-[1px] bg-[#C0C0C0]/40" />
            <p className="text-[10px] tracking-[0.36em] text-[#C0C0C0] uppercase">
              With Love,
            </p>
            <p className="mt-2 font-display text-2xl tracking-[0.28em] text-[#F2ECEB] uppercase sm:text-3xl">
              Akjemal
            </p>
          </div>

          {/* Decorative bottom burgundy rule */}
          <div className="mx-auto mt-12 h-[1px] w-24 bg-[#481B2A]" />
        </div>
      </RevealOnScroll>

      {/* Colophon */}
      <div className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-3 border-t border-[#C0C0C0]/15 pt-8 text-center text-[10px] tracking-[0.28em] text-[#777174] uppercase sm:flex-row sm:text-left">
        <span>The Wishlist — By Akjemal</span>
        <span>Birthday &amp; New Year Edition</span>
      </div>
    </footer>
  );
}
