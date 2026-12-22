export function MagazineCoverHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[94svh] flex-col items-center justify-between px-6 pt-24 pb-12 sm:px-10 sm:pt-28 sm:pb-16"
    >
      {/* Subtle top magazine masthead line */}
      <div className="animate-hero-in flex w-full max-w-5xl items-center justify-between border-t border-b border-[#C0C0C0]/25 py-3 text-[9px] tracking-[0.32em] text-[#C0C0C0] uppercase sm:text-[10px]">
        <span>Birthday &amp; New Year Edition</span>
        <span className="hidden h-1 w-1 rotate-45 bg-[#481B2A] sm:inline-block" />
        <span>A Personal Collection</span>
      </div>

      {/* Main Vogue Cover Focal Centerpiece */}
      <div className="relative my-12 flex w-full max-w-4xl flex-col items-center text-center sm:my-16">
        {/* Whisper dark backing strictly behind letters so lace stays visible all around */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(9,9,9,0.72) 0%, rgba(9,9,9,0.32) 55%, rgba(9,9,9,0) 100%)",
          }}
        />

        <p className="animate-hero-in mb-5 text-[10px] tracking-[0.38em] text-[#C0C0C0] uppercase sm:mb-7 sm:text-[11px]">
          Issue N° 01 · Private Journal
        </p>

        <h1 className="animate-hero-in font-display text-[clamp(3.2rem,11vw,7.4rem)] leading-[0.94] font-normal tracking-[0.1em] text-[#F2ECEB] uppercase">
          The
          <br className="sm:hidden" />{" "}
          Wishlist
        </h1>

        {/* Subtitle italic serif */}
        <p className="animate-hero-in-delayed mt-6 font-editorial text-2xl font-light italic tracking-[0.06em] text-[#F2ECEB]/90 sm:mt-8 sm:text-4xl">
          Birthday &amp; New Year Edition
        </p>

        <p className="animate-hero-in-delayed mt-3 font-editorial text-lg tracking-[0.22em] text-[#C0C0C0] lowercase italic sm:text-xl">
          by{" "}
          <span className="font-display text-base font-normal tracking-[0.3em] text-[#F2ECEB] not-italic uppercase sm:text-lg">
            Akjemal
          </span>
        </p>

        {/* Decorative silver line with centered deep burgundy diamond */}
        <div className="animate-hairline my-8 flex w-full max-w-xs items-center gap-4 sm:my-10 sm:max-w-sm">
          <span className="h-[1px] flex-1 bg-[#C0C0C0]/55" />
          <span className="h-2 w-2 rotate-45 border border-[#C0C0C0]/70 bg-[#481B2A]" />
          <span className="h-[1px] flex-1 bg-[#C0C0C0]/55" />
        </div>

        {/* Cover quote */}
        <blockquote className="animate-hero-in-late max-w-md font-editorial text-xl font-light italic tracking-[0.04em] text-[#F2ECEB]/92 sm:text-2xl">
          “Little things that make life beautiful.”
        </blockquote>
      </div>

      {/* Minimal scroll invitation */}
      <div className="animate-hero-in-late flex flex-col items-center gap-3">
        <a
          href="#pandora"
          className="group flex flex-col items-center gap-3 text-[10px] tracking-[0.34em] text-[#C0C0C0] uppercase transition-colors hover:text-[#F2ECEB]"
        >
          <span>Begin Reading</span>
          <span className="block h-10 w-[1px] bg-gradient-to-b from-[#C0C0C0]/70 to-[#481B2A] transition-transform duration-500 group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}
