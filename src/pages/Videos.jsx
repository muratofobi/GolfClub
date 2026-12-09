import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, Volume2, VolumeX } from "lucide-react";
import { brandConfig } from "../config/brandConfig";
import { useStore } from "../context/StoreContext";
import "../styles/Videos.css";

function VideoGridCard({ reel }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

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
      { threshold: 0.3 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [reel.videoUrl]);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <a
      href={reel.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="videos-card"
    >
      {reel.videoUrl && (
        <video
          ref={videoRef}
          src={reel.videoUrl}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          className="videos-media"
        />
      )}

      {/* Hafif Karartma */}
      <div className="videos-overlay" />

      {/* Sağ Üst: Ses Aç/Kapat */}
      {reel.videoUrl && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
          className="videos-mute-btn"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      )}

      {/* Alt Başlık & Instagram Link İkonu */}
      <div className="videos-card-footer">
        <div>
          <p className="videos-card-tag">Instagram Reels</p>
          <span className="videos-card-title">{reel.title}</span>
        </div>
        <ArrowUpRight size={20} className="videos-card-arrow" />
      </div>
    </a>
  );
}

export default function Videos() {
  const { reels, loading } = useStore();

  return (
    <section className="videos-section">
      {/* Üst Başlık & Instagram Butonu */}
      <div className="videos-header">
        <div>
          <p className="videos-eyebrow">
            @golfclubstore • {loading ? "..." : `${reels.length} Video`}
          </p>
          <h1 className="videos-title">Lookbook &amp; Videolar</h1>
        </div>

        <a
          href={brandConfig.links.instagramReels}
          target="_blank"
          rel="noopener noreferrer"
          className="videos-ig-btn"
        >
          <span aria-hidden="true" className="videos-ig-btn-bg" />
          <span className="videos-ig-btn-content">
            <span>Instagram Reels&apos;a Git</span>
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>

      {/* 3'lü Dikey Video Izgarası */}
      {loading ? (
        <div className="videos-loading">
          <Loader2 className="videos-spin" size={24} />
        </div>
      ) : reels.length > 0 ? (
        <div className="videos-grid">
          {reels.map((reel) => (
            <VideoGridCard key={reel.id} reel={reel} />
          ))}
        </div>
      ) : (
        <div className="videos-empty">Henüz video eklenmedi.</div>
      )}
    </section>
  );
}