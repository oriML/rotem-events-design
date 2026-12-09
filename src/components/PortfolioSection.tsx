"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";

const accentRingMap = {
  pink: "hover:ring-pink/70",
  peach: "hover:ring-peach/80",
  yellow: "hover:ring-yellow/90",
  mint: "hover:ring-mint/90",
  lavender: "hover:ring-lavender/80",
} as const;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showNext();
      if (e.key === "ArrowRight") showPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showNext, showPrev]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setSelectedIndex(null);
    setActiveCategory(cat);
  };

  return (
    <section id="portfolio" className="relative py-20 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.15] text-charcoal">
              רגעים שעיצבנו באהבה
            </h2>
            <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
              הצצה לאירועים אמיתיים, עמדות צילום, בלונים ומתוקים בהדפסה אישית.
              לחצו על כל תמונה כדי לצפות מקרוב בפרטים הקטנים.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="סינון גלריית עבודות"
            className="flex flex-wrap items-center gap-2.5"
          >
            {galleryCategories.map((category) => {
              const isActive = activeCategory === category.id;
              const count =
                category.id === "all"
                  ? galleryItems.length
                  : galleryItems.filter((item) => item.category === category.id)
                      .length;

              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-charcoal text-cream shadow-[0_8px_20px_rgba(41,37,43,0.16)]"
                      : "bg-cream-deep text-charcoal/80 hover:bg-pink/22 hover:text-charcoal"
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-cream/18 text-cream"
                        : "bg-cream text-charcoal/65"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Masonry Gallery */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-5 [column-fill:_balance]">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: (idx % 4) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="break-inside-avoid mb-4 sm:mb-5"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`הגדל תמונה: ${item.title}`}
                className={`group relative block w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-cream-deep text-right ring-2 ring-transparent transition-all duration-300 cursor-zoom-in ${accentRingMap[item.accent]}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 48vw, (max-width: 1024px) 32vw, 24vw"
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Mobile visible small title */}
                <div className="sm:hidden pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent pt-7 pb-2.5 px-3">
                  <span className="block text-cream text-[11px] font-medium leading-snug line-clamp-2">
                    {item.title}
                  </span>
                </div>

                {/* Desktop hover editorial caption overlay */}
                <div className="hidden sm:flex pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/72 via-charcoal/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 flex-col justify-between p-4">
                  <span className="self-end inline-flex items-center justify-center w-8 h-8 rounded-full bg-cream/90 text-charcoal shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                  <span className="text-cream text-sm font-medium leading-snug">
                    {item.title}
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const deltaX =
                (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(deltaX) > 45) {
                if (deltaX > 0) {
                  showNext();
                } else {
                  showPrev();
                }
              }
            }}
            className="fixed inset-0 z-50 bg-charcoal/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between text-cream z-20"
            >
              <span className="rounded-full bg-cream/12 px-4 py-1.5 text-sm font-medium tabular-nums">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="סגור תצוגה מוגדלת"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/14 text-cream hover:bg-pink hover:text-charcoal transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Previous button (right side in RTL) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="תמונה קודמת"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-cream/14 text-cream hover:bg-cream hover:text-charcoal transition-colors absolute right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Next button (left side in RTL) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="תמונה הבאה"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-cream/14 text-cream hover:bg-cream hover:text-charcoal transition-colors absolute left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Content */}
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[82vh] flex flex-col items-center"
            >
              <div className="relative w-full flex items-center justify-center">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  priority
                  sizes="92vw"
                  className="max-h-[70vh] w-auto h-auto rounded-2xl object-contain shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="mt-4 text-center max-w-xl px-4">
                <p className="font-display text-lg sm:text-xl text-cream">
                  {activeItem.title}
                </p>
                <p className="mt-1 text-sm text-cream/75">{activeItem.alt}</p>
              </div>

              {/* Mobile prev/next controls */}
              <div className="mt-4 flex sm:hidden items-center gap-4">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="תמונה קודמת"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream/15 text-cream px-4 py-2 text-sm font-medium"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>הקודמת</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="תמונה הבאה"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream/15 text-cream px-4 py-2 text-sm font-medium"
                >
                  <span>הבאה</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
