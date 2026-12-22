export function LaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090909]"
    >
      {/* Primary realistic black floral lace pattern repeating seamlessly */}
      <div
        className="absolute inset-0 opacity-95"
        style={{
          backgroundImage: "url('/images/texture/black-floral-lace-dark.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "clamp(460px, 50vw, 720px) auto",
          backgroundPosition: "center top",
        }}
      />

      {/* Secondary subtle dark vignette with deep wine edge whisper for depth & readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, rgba(9,9,9,0.08) 0%, rgba(9,9,9,0.34) 68%, rgba(9,9,9,0.62) 100%)",
        }}
      />

      {/* Whisper of dark wine (#35131E) atmosphere at top and bottom margins */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(53,19,30,0.24) 0%, rgba(9,9,9,0.16) 24%, rgba(9,9,9,0.22) 76%, rgba(53,19,30,0.32) 100%)",
        }}
      />
    </div>
  );
}
