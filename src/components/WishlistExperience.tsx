"use client";

import { useCallback, useState } from "react";
import { WISHLIST_CATEGORIES, type WishlistPhoto } from "@/data/wishlist";
import { CategoryEditorialSection } from "./CategoryEditorialSection";
import { EditorialNav } from "./EditorialNav";
import { FlowersSweetsSection } from "./FlowersSweetsSection";
import { LightboxModal } from "./LightboxModal";
import { MagazineCoverHero } from "./MagazineCoverHero";
import { PersonalMessageFooter } from "./PersonalMessageFooter";

interface LightboxState {
  sectionTitle: string;
  photos: WishlistPhoto[];
  index: number | null;
}

export function WishlistExperience() {
  const [lightbox, setLightbox] = useState<LightboxState>({
    sectionTitle: "",
    photos: [],
    index: null,
  });

  const handleOpenPhoto = useCallback(
    (sectionTitle: string, photos: WishlistPhoto[], index: number) => {
      setLightbox({ sectionTitle, photos, index });
    },
    []
  );

  const handleClose = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const handleNavigate = useCallback((nextIndex: number) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <div className="relative z-10 min-h-screen overflow-x-clip">
      <EditorialNav />

      <main>
        <MagazineCoverHero />

        {WISHLIST_CATEGORIES.map((category) => (
          <CategoryEditorialSection
            key={category.id}
            category={category}
            onOpenPhoto={handleOpenPhoto}
          />
        ))}

        <FlowersSweetsSection onOpenPhoto={handleOpenPhoto} />
      </main>

      <PersonalMessageFooter />

      <LightboxModal
        photos={lightbox.photos}
        currentIndex={lightbox.index}
        sectionTitle={lightbox.sectionTitle}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
