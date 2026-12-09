import { useState, useRef, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import "../styles/ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useStore();
  const product = products.find((p) => p.id === id);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Ana galeri tut-çek (swipe) state & ref'leri
  const [isGalleryDragging, setIsGalleryDragging] = useState(false);
  const galleryStartX = useRef(null);
  const galleryDeltaX = useRef(0);
  const didGallerySwipe = useRef(false);

  // Lightbox Zoom & Pan state & ref'leri
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0 });

  // Her ürün açılışında eşit olasılıkla (Fisher-Yates) 4 rastgele öneri seç
  const recommendedProducts = useMemo(() => {
    const candidates = products.filter((p) => p.id !== id);
    const shuffled = [...candidates];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 4);
  }, [id, products]);

  // Başka ürüne geçilince her şeyi sıfırla
  useEffect(() => {
    setCurrentIndex(0);
    setIsLightboxOpen(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [id]);

  // Fotoğraf değiştiğinde veya Lightbox kapandığında zoom/pan sıfırla
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [currentIndex, isLightboxOpen]);

  // Lightbox açıkken arkaplan kaymasını kilitle + klavye kısayolları
  useEffect(() => {
    if (!isLightboxOpen || !product) return;

    document.body.style.overflow = "hidden";
    const totalImages = product.images?.length || 0;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (totalImages > 1 && e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
      }
      if (totalImages > 1 && e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, product]);

  if (loading) {
    return (
      <div className="pd-loading">
        <Loader2 className="pd-spin" size={24} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pd-not-found">
        <h1 className="pd-not-found-title">Ürün Bulunamadı</h1>
        <Link to="/" className="pd-not-found-btn">
          <ArrowLeft size={16} />
          <span>Koleksiyona Dön</span>
        </Link>
      </div>
    );
  }

  const images = product.images || [];
  const total = images.length;

  const goPrev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const openShopier = (e) => {
    e?.stopPropagation();
    window.open(product.shopierUrl, "_blank", "noopener,noreferrer");
  };

  // --- ANA GALERİ: HEM DOKUNMATİK HEM MOUSE İLE KAYDIRMA ---
  const startGalleryDrag = (clientX) => {
    galleryStartX.current = clientX;
    galleryDeltaX.current = 0;
    didGallerySwipe.current = false;
    setIsGalleryDragging(true);
  };

  const moveGalleryDrag = (clientX) => {
    if (galleryStartX.current === null) return;
    galleryDeltaX.current = clientX - galleryStartX.current;
    if (Math.abs(galleryDeltaX.current) > 10) {
      didGallerySwipe.current = true;
    }
  };

  const endGalleryDrag = () => {
    if (galleryStartX.current === null) return;
    if (total > 1) {
      if (galleryDeltaX.current > 45) {
        goPrev();
      } else if (galleryDeltaX.current < -45) {
        goNext();
      }
    }
    galleryStartX.current = null;
    setIsGalleryDragging(false);
  };

  const handleGalleryClick = () => {
    if (didGallerySwipe.current) {
      didGallerySwipe.current = false;
      return;
    }
    setIsLightboxOpen(true);
  };

  // --- LIGHTBOX: MOUSE ROLL ZOOM & TUT-ÇEK PAN ---
  const updateZoom = (nextZoom) => {
    const clamped = Math.min(3.5, Math.max(1, Number(nextZoom.toFixed(2))));
    setZoom(clamped);
    if (clamped === 1) {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleLightboxWheel = (e) => {
    e.stopPropagation();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    updateZoom(zoom + delta);
  };

  const handlePanStart = (clientX, clientY) => {
    if (zoom <= 1) return;
    setIsPanning(true);
    panStart.current = { x: clientX - pan.x, y: clientY - pan.y };
  };

  const handlePanMove = (clientX, clientY) => {
    if (!isPanning || zoom <= 1) return;
    setPan({
      x: clientX - panStart.current.x,
      y: clientY - panStart.current.y,
    });
  };

  const handlePanEnd = () => {
    setIsPanning(false);
  };

  return (
    <div className="pd-container">
      {/* Geri Dön Linki */}
      <Link to="/" className="pd-back-link">
        <ArrowLeft size={16} />
        <span>Koleksiyona Dön</span>
      </Link>

      <div className="pd-grid">
        {/* 1. SATIR SOL: Büyük Fotoğraf */}
        <div className="pd-gallery-col">
          <div
            onTouchStart={(e) => startGalleryDrag(e.touches[0].clientX)}
            onTouchMove={(e) => moveGalleryDrag(e.touches[0].clientX)}
            onTouchEnd={endGalleryDrag}
            onMouseDown={(e) => startGalleryDrag(e.clientX)}
            onMouseMove={(e) => {
              if (isGalleryDragging) moveGalleryDrag(e.clientX);
            }}
            onMouseUp={endGalleryDrag}
            onMouseLeave={endGalleryDrag}
            onClick={handleGalleryClick}
            title="Yakından incelemek için tıklayın, değiştirmek için kaydırın"
            className={`pd-gallery-frame ${
              isGalleryDragging ? "pd-gallery-frame--dragging" : ""
            }`}
          >
            <div className="pd-gallery-inner">
              <img
                src={images[currentIndex]}
                alt={`${product.name} - Görsel ${currentIndex + 1}`}
                draggable={false}
                className="pd-gallery-img"
              />

              {/* Sol Üst Büyütme İpucu */}
              <div className="pd-zoom-hint">
                <ZoomIn size={16} />
              </div>

              {/* Sağ Üst "Shopier'de Gör" Butonu */}
              <a
                href={product.shopierUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className="pd-shopier-badge"
              >
                <span className="pd-shopier-badge-top">Shopier&apos;de</span>
                <span className="pd-shopier-badge-bottom">
                  <span>Gör</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>

              {/* Sol / Sağ Oklar */}
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={goPrev}
                    aria-label="Önceki fotoğraf"
                    className="pd-gallery-nav pd-gallery-nav--prev"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={goNext}
                    aria-label="Sonraki fotoğraf"
                    className="pd-gallery-nav pd-gallery-nav--next"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Alt Nokta Göstergeleri */}
              {total > 1 && (
                <div className="pd-gallery-dots">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIndex(idx);
                      }}
                      className={`pd-gallery-dot ${
                        idx === currentIndex ? "pd-gallery-dot--active" : ""
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. SATIR SOL: Küçük Önizleme Şeridi */}
        {total > 1 && (
          <div className="pd-thumbs-row">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`pd-thumb-btn ${
                  idx === currentIndex ? "pd-thumb-btn--active" : ""
                }`}
              >
                <img src={img} alt={`Küçük görsel ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}

        {/* 1. SATIR SAĞ: Üst Bilgiler + Önerilen 2x2 Parçalar */}
        <div className="pd-info-col">
          <div className="pd-info-top">
            <div className="pd-header-block">
              <p className="pd-category">{product.category}</p>
              <h1 className="pd-title">{product.name}</h1>
            </div>

            {/* Özellikler */}
            <div className="pd-specs">
              {product.fit && (
                <div className="pd-spec-row">
                  <span className="pd-spec-label">Kalıp</span>
                  <span className="pd-spec-value">{product.fit}</span>
                </div>
              )}
              {product.fabric && (
                <div className="pd-spec-row">
                  <span className="pd-spec-label">Kumaş</span>
                  <span className="pd-spec-value">{product.fabric}</span>
                </div>
              )}
            </div>

            {/* Açıklama */}
            {product.description && (
              <p className="pd-description">{product.description}</p>
            )}

            {/* Shopier Butonu */}
            <div className="pd-buy-block">
              <button
                type="button"
                onClick={openShopier}
                className="pd-buy-btn"
              >
                <ShoppingBag size={16} />
                <span>Shopier&apos;den Satın Al</span>
                <ArrowUpRight size={16} />
              </button>

              <p className="pd-buy-note">
                Satın alma ve beden seçimi güvenli Shopier mağazamız üzerinden
                tamamlanır.
              </p>
            </div>
          </div>

          {/* 2x2 Önerilen Parçalar */}
          {recommendedProducts.length > 0 && (
            <div className="pd-rec-wrapper">
              <div className="pd-rec-box">
                <p className="pd-rec-title">Önerilen Diğer Parçalar</p>

                <div className="pd-rec-grid">
                  {recommendedProducts.map((item) => (
                    <Link
                      key={item.id}
                      to={`/urun/${item.id}`}
                      title={item.name}
                      className="pd-rec-card"
                    >
                      <img
                        src={item.images?.[0]}
                        alt={item.name}
                        loading="lazy"
                      />
                      <div className="pd-rec-overlay">
                        <span className="pd-rec-name">{item.name}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DİNAMİK TAM EKRAN BÜYÜTEÇ */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          onWheel={handleLightboxWheel}
          className="pd-lightbox"
        >
          {/* Üst Sol: Zoom Kontrolleri */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="pd-lightbox-zoom-bar"
          >
            <button
              type="button"
              onClick={() => updateZoom(zoom - 0.5)}
              aria-label="Uzaklaştır"
              className="pd-lightbox-zoom-btn"
            >
              <ZoomOut size={16} />
            </button>
            <span className="pd-lightbox-zoom-val">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => updateZoom(zoom + 0.5)}
              aria-label="Yakınlaştır"
              className="pd-lightbox-zoom-btn"
            >
              <ZoomIn size={16} />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => updateZoom(1)}
                aria-label="Sıfırla"
                className="pd-lightbox-zoom-btn pd-lightbox-zoom-reset"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>

          {/* Üst Sağ: Kapat */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Kapat"
            className="pd-lightbox-icon-btn pd-lightbox-close"
          >
            <X size={20} />
          </button>

          {/* Sol / Sağ Oklar */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Önceki fotoğraf"
                className="pd-lightbox-icon-btn pd-lightbox-prev"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki fotoğraf"
                className="pd-lightbox-icon-btn pd-lightbox-next"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Büyütülmüş & Gezilebilir Görsel */}
          <div
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => handlePanStart(e.clientX, e.clientY)}
            onMouseMove={(e) => handlePanMove(e.clientX, e.clientY)}
            onMouseUp={handlePanEnd}
            onMouseLeave={handlePanEnd}
            onTouchStart={(e) =>
              handlePanStart(e.touches[0].clientX, e.touches[0].clientY)
            }
            onTouchMove={(e) =>
              handlePanMove(e.touches[0].clientX, e.touches[0].clientY)
            }
            onTouchEnd={handlePanEnd}
            onDoubleClick={() => updateZoom(zoom > 1 ? 1 : 2)}
            className={`pd-lightbox-stage ${
              zoom > 1
                ? isPanning
                  ? "pd-lightbox-stage--grabbing"
                  : "pd-lightbox-stage--grab"
                : ""
            }`}
          >
            <img
              src={images[currentIndex]}
              alt={`${product.name} - Tam Ekran`}
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
              className={`pd-lightbox-img ${
                isPanning ? "pd-lightbox-img--panning" : ""
              }`}
            />
          </div>

          {/* Alt Bilgi & Sayaç */}
          <div className="pd-lightbox-footer">
            {total > 1 && (
              <span>
                {currentIndex + 1} / {total}
              </span>
            )}
            <span className="pd-lightbox-hint">
              Yakınlaştırmak için kaydırın • Çift tıkla büyüt
            </span>
          </div>
        </div>
      )}
    </div>
  );
}