import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  const mainImage = product.images?.[0];
  const hoverImage = product.images?.[1];

  return (
    <Link to={`/urun/${product.id}`} className="group block">
      {/* 4:5 Çerçeveli Fotoğraf Alanı */}
      <div className="relative aspect-[4/5] bg-brand-surface border border-brand-border p-2 sm:p-2.5 overflow-hidden">
        <div className="relative w-full h-full overflow-hidden bg-[#efece6]">
          {mainImage && (
            <img
              src={mainImage}
              alt={product.name}
              loading="lazy"
              className={`w-full h-full object-cover transition-all duration-700 ${
                hoverImage
                  ? "group-hover:opacity-0 group-active:opacity-0"
                  : "group-hover:scale-105 group-active:scale-105"
              }`}
            />
          )}

          {hoverImage && (
            <img
              src={hoverImage}
              alt={`${product.name} detay`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 group-active:opacity-100 group-active:scale-105 transition-all duration-700"
            />
          )}

          {/* Sol Üst Kategori Etiketi */}
          <span className="absolute top-2.5 left-2.5 bg-brand-bg/90 backdrop-blur-xs text-brand-ink text-[10px] uppercase tracking-[0.16em] px-2.5 py-1">
            {product.category}
          </span>

          {/* Sağ Alt İncele İkonu */}
          <span className="absolute bottom-2.5 right-2.5 w-8 h-8 bg-brand-ink text-brand-bg flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Ürün Alt Bilgileri */}
      <div className="pt-3.5 space-y-1">
        <h3 className="font-serif text-lg sm:text-xl text-brand-ink leading-snug group-hover:underline group-active:underline underline-offset-4">
          {product.name}
        </h3>
        <p className="text-xs text-brand-muted">
          {[product.fit, product.fabric].filter(Boolean).join(" • ")}
        </p>
      </div>
    </Link>
  );
}