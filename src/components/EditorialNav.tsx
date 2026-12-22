"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "pandora", label: "Pandora" },
  { id: "swarovski", label: "Swarovski" },
  { id: "duman", label: "Duman" },
  { id: "books", label: "Books" },
  { id: "dji", label: "DJI Mic" },
  { id: "candles", label: "Candles" },
  { id: "organizer", label: "Organizer" },
  { id: "flowers", label: "Flowers" },
  { id: "note", label: "Note" },
];

export function EditorialNav() {
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-[#C0C0C0]/20 bg-[#090909]/85 backdrop-blur-md"
          : "border-b border-transparent bg-[#090909]/25 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-display text-xs tracking-[0.28em] text-[#F2ECEB] uppercase transition-colors hover:text-[#C0C0C0] sm:text-[13px]"
        >
          The Wishlist
        </a>

        {/* Desktop editorial index */}
        <nav aria-label="Wishlist sections" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-[10px] tracking-[0.22em] uppercase transition-colors ${
                  isActive
                    ? "text-[#F2ECEB]"
                    : "text-[#C0C0C0]/75 hover:text-[#F2ECEB]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#481B2A] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close index menu" : "Open index menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-editorial-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative flex h-9 w-9 items-center justify-center border border-[#C0C0C0]/25 text-[#F2ECEB] transition-colors duration-300 hover:border-[#C0C0C0]/60 lg:hidden"
        >
          <Menu
            aria-hidden="true"
            className={`absolute h-4 w-4 stroke-[1.5] transition-all duration-300 ease-out ${
              menuOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <X
            aria-hidden="true"
            className={`absolute h-4 w-4 stroke-[1.5] transition-all duration-300 ease-out ${
              menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Mobile full-width contents drawer */}
      <div
        id="mobile-editorial-nav"
        aria-hidden={!menuOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile wishlist index"
            className={`border-t border-[#C0C0C0]/15 bg-[#090909]/95 px-6 py-6 backdrop-blur-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? "translate-y-0" : "-translate-y-2"
            }`}
          >
            <p className="mb-4 text-[10px] tracking-[0.3em] text-[#777174] uppercase">
              Contents
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li
                    key={item.id}
                    className={`transition-[opacity,transform] duration-400 ease-out ${
                      menuOpen ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0"
                    }`}
                    style={{
                      transitionDelay: menuOpen ? `${60 + idx * 30}ms` : "0ms",
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-2 border-b py-2 font-editorial text-lg tracking-wide transition-colors ${
                        isActive
                          ? "border-[#481B2A] text-[#F2ECEB]"
                          : "border-[#C0C0C0]/15 text-[#C0C0C0] hover:text-[#F2ECEB]"
                      }`}
                    >
                      <span
                        className={`h-1 w-1 rotate-45 ${
                          isActive ? "bg-[#481B2A]" : "bg-[#C0C0C0]/50"
                        }`}
                      />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
