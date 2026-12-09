import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { brandConfig } from "../config/brandConfig";
import { useStore } from "../context/StoreContext";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import ReelsSection from "../components/ReelsSection";
import CategoryFilterBar from "../components/CategoryFilterBar";
import "../styles/Home.css";

const HOME_MAX_PRODUCTS = 9;

export default function Home() {
  const { products, loading } = useStore();

  // Ana sayfada "Tüm Ürünler" yerine "Sizin İçin" sekmesi yer alır
  const homeCategories = useMemo(
    () => [
      "Sizin İçin",
      ...brandConfig.categories.filter((c) => c !== "Tüm Ürünler"),
    ],
    []
  );

  const [selectedCategory, setSelectedCategory] = useState("Sizin İçin");

  // "Sizin İçin" sekmesi için Fisher-Yates ile eşit olasılıklı rastgele sıralama
  const shuffledProducts = useMemo(() => {
    const copy = [...products];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [products]);

  const displayedProducts = useMemo(() => {
    const list =
      selectedCategory === "Sizin İçin"
        ? shuffledProducts
        : products.filter((p) => p.category === selectedCategory);

    return list.slice(0, HOME_MAX_PRODUCTS);
  }, [selectedCategory, shuffledProducts, products]);

  return (
    <div>
      <HeroBanner />

      <section id="koleksiyon" className="home-collection">
        {/* Başlık & Kaydırmalı Kategori Filtreleri */}
        <div className="home-collection-header">
          <div>
            <p className="home-eyebrow">Katalog</p>
            <h2 className="home-title">Gömlek Koleksiyonu</h2>
          </div>

          <CategoryFilterBar
            categories={homeCategories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        {/* Ürün Izgarası (Maksimum 9 ürün) */}
        {loading ? (
          <div className="home-loading">
            <Loader2 className="home-spin" size={24} />
          </div>
        ) : displayedProducts.length > 0 ? (
          <div className="home-product-grid">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="home-empty">
            Bu kategoride henüz ürün bulunmuyor.
          </div>
        )}

        {/* Tüm Koleksiyona Yönlendirme */}
        <div className="home-cta-wrapper">
          <Link to="/koleksiyon" className="home-cta-link">
            <span>Tüm Koleksiyonu Gör</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <ReelsSection />
    </div>
  );
}