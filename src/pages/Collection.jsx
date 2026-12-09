import { useState } from "react";
import { Loader2 } from "lucide-react";
import { brandConfig } from "../config/brandConfig";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import CategoryFilterBar from "../components/CategoryFilterBar";

export default function Collection() {
  const [selectedCategory, setSelectedCategory] = useState("Tüm Ürünler");
  const { products, loading } = useStore();

  const filteredProducts =
    selectedCategory === "Tüm Ürünler"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Başlık & Kaydırmalı Kategori Filtreleri */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-brand-muted mb-2">
            Katalog • {loading ? "..." : `${filteredProducts.length} Ürün`}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-brand-ink">
            Gömlek Koleksiyonu
          </h1>
        </div>

        <CategoryFilterBar
          categories={brandConfig.categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Ürün Izgarası */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-brand-muted" />
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-sm text-brand-muted">
          Bu kategoride henüz ürün bulunmuyor.
        </div>
      )}
    </section>
  );
}