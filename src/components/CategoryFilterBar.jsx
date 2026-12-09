import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CategoryFilterBar({
  categories,
  selectedCategory,
  onSelect,
}) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [checkScroll, categories]);

  const scrollByAmount = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 200, behavior: "smooth" });
  };

  const isScrollable = canScrollLeft || canScrollRight;

  return (
    <div className="w-full lg:w-auto min-w-0 flex flex-col gap-2">
      {/* Üstte Ufak Yönlendirme Okları (Sadece taşma olduğunda görünür) */}
      {isScrollable && (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            disabled={!canScrollLeft}
            aria-label="Kategorileri sola kaydır"
            className="w-7 h-7 border border-brand-border flex items-center justify-center text-brand-ink hover:border-brand-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            disabled={!canScrollRight}
            aria-label="Kategorileri sağa kaydır"
            className="w-7 h-7 border border-brand-border flex items-center justify-center text-brand-ink hover:border-brand-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Tek Satır, Kaydırmalı Kategori Şeridi */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                isActive
                  ? "bg-brand-ink text-brand-bg border-brand-ink"
                  : "bg-transparent text-brand-muted border-brand-border hover:border-brand-ink hover:text-brand-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}