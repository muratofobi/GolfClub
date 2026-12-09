import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { brandConfig } from "../config/brandConfig";

const leftLinks = [
  { label: "Ana Sayfa", to: "/" },
  { label: "Koleksiyon", to: "/koleksiyon" },
];

const rightLinks = [
  { label: "Videolar", to: "/videolar" },
  { label: "Mağaza & İletişim", to: "/iletisim" },
];

const allLinks = [...leftLinks, ...rightLinks];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mobil menü açıkken arkaplan kaymasını kilitle ve ESC ile kapat
  useEffect(() => {
    if (!mobileMenuOpen) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinkClass = ({ isActive }) =>
    `text-xs uppercase tracking-[0.18em] transition-colors pb-0.5 border-b ${
      isActive
        ? "text-brand-ink border-brand-ink font-medium"
        : "text-brand-muted border-transparent hover:text-brand-ink"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-border">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Sol Menü (Masaüstü - 2 Başlık) */}
          <nav className="hidden md:flex items-center gap-8">
            {leftLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobil Menü Butonu (Yavaş İkon Geçişi) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menüyü aç veya kapat"
            aria-expanded={mobileMenuOpen}
            className="md:hidden relative w-9 h-9 -ml-2 flex items-center justify-center text-brand-ink hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Menu
              className={`w-5 h-5 absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen
                  ? "opacity-0 rotate-90 scale-75"
                  : "opacity-100 rotate-0 scale-100"
              }`}
            />
            <X
              className={`w-5 h-5 absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen
                  ? "opacity-100 rotate-0 scale-100"
                  : "opacity-0 -rotate-90 scale-75"
              }`}
            />
          </button>

          {/* Tam Ortalanmış Logo (Asla Kaymaz) */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 group whitespace-nowrap"
          >
            {brandConfig.logoUrl ? (
              <img
                src={brandConfig.logoUrl}
                alt={brandConfig.name}
                className="h-8 sm:h-10 w-auto object-contain"
              />
            ) : (
              <span className="font-serif text-xl sm:text-3xl font-semibold tracking-[0.16em] text-brand-ink">
                {brandConfig.name}
              </span>
            )}
          </Link>

          {/* Sağ Menü (Masaüstü - 2 Başlık) */}
          <nav className="hidden md:flex items-center gap-8">
            {rightLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobilde sağ taraf dengeleyici */}
          <div className="md:hidden w-9" />
        </div>
      </header>

      {/* MOBİL OVERLAY MENÜ (Yukarıdan Aşağıya Akar / Aşağıdan Yukarıya Toplanır) */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden fixed inset-0 top-16 sm:top-20 z-40 overflow-hidden ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Arkaplan: Siteyi Hafif Karartan ve Çok Hafif Bulanıklaştıran Katman */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-brand-ink/40 backdrop-blur-[3px] transition-opacity duration-500 ease-in-out ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Navbar'ın Altından Akıp Yukarıya Çekilen Menü Paneli */}
        <nav
          className={`relative bg-brand-bg/95 backdrop-blur-md border-b border-brand-border shadow-2xl px-6 py-12 transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="flex flex-col items-center space-y-7">
            {allLinks.map((item, idx) => {
              const reverseIdx = allLinks.length - 1 - idx;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    transitionDelay: mobileMenuOpen
                      ? `${110 + idx * 75}ms`
                      : `${reverseIdx * 40}ms`,
                  }}
                  className={({ isActive }) =>
                    `font-serif text-3xl tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileMenuOpen
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-4 opacity-0"
                    } ${
                      isActive
                        ? "text-brand-ink border-b border-brand-ink pb-1"
                        : "text-brand-ink/70 hover:text-brand-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}