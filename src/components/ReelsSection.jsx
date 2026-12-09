import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { brandConfig } from "../config/brandConfig";
import { useStore } from "../context/StoreContext";
import "../styles/ReelsSection.css";

function ReelCard({ reel }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !reel.videoUrl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [reel.videoUrl]);

  return (
    <a
      href={reel.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="reels-card"
    >
      {reel.videoUrl && (
        <video
          ref={videoRef}
          src={reel.videoUrl}
          muted
          loop
          playsInline
          preload="metadata"
          draggable={false}
          className="reels-card-video"
        />
      )}

      <div className="reels-card-overlay" />

      <div className="reels-card-play">
        <Play size={14} fill="#ffffff" />
      </div>

      <div className="reels-card-footer">
        <span className="reels-card-title">{reel.title}</span>
        <ArrowUpRight size={16} className="reels-card-arrow" />
      </div>
    </a>
  );
}

export default function ReelsSection() {
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const didDrag = useRef(false);

  const { reels } = useStore();
  if (reels.length === 0) return null;

  const handleScroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = direction === "left" ? -504 : 504;
    scrollContainerRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  // Mouse tut-çek başlangıcı
  const handleMouseDown = (e) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setIsDragging(true);
    didDrag.current = false;
    startX.current = e.pageX - container.offsetLeft;
    scrollLeftStart.current = container.scrollLeft;
  };

  // Mouse sürükleme hareketi
  const handleMouseMove = (e) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();

    const container = scrollContainerRef.current;
    const x = e.pageX - container.offsetLeft;
    const walk = x - startX.current;

    if (Math.abs(walk) > 6) {
      didDrag.current = true;
    }

    container.scrollLeft = scrollLeftStart.current - walk * 1.25;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  // Sürükleme yapıldıysa bırakınca yanlışlıkla linke tıklamasını engelle
  const handleClickCapture = (e) => {
    if (didDrag.current) {
      e.preventDefault();
      e.stopPropagation();
      didDrag.current = false;
    }
  };

  return (
    <section className="reels-section">
      <div className="reels-container">
        {/* Üst Başlık + Kutulu Buton + Kaydırma Okları */}
        <div className="reels-header">
          <div>
            <p className="reels-eyebrow">@golfclubstore</p>
            <h2 className="reels-title">Instagram&apos;da Golf Club</h2>
          </div>

          <div className="reels-controls">
            {/* Masaüstü Kaydırma Okları */}
            <div className="reels-arrows">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Sola kaydır"
                className="reels-arrow-btn"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Sağa kaydır"
                className="reels-arrow-btn"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Instagram Gradyanlı "Tüm Reels'ları Gör" Butonu */}
            <a
              href={brandConfig.links.instagramReels}
              target="_blank"
              rel="noopener noreferrer"
              className="reels-ig-btn"
            >
              <span aria-hidden="true" className="reels-ig-btn-bg" />
              <span className="reels-ig-btn-content">
                <span>Tüm Reels&apos;ları Gör</span>
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
        </div>

        {/* Yatay Kaydırmalı + Mouse Tut-Çek Reels Şeridi */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          className={`reels-track ${isDragging ? "reels-track--dragging" : ""}`}
        >
          {reels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} />
          ))}
        </div>
      </div>
    </section>
  );
}