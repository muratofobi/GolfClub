import { MapPin, Clock, ArrowUpRight, ShoppingBag, Navigation } from "lucide-react";
import { brandConfig } from "../config/brandConfig";

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const { storeLocation, links } = brandConfig;

  const embedUrl =
    storeLocation.mapEmbedUrl ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      storeLocation.addressText
    )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Üst Başlık */}
      <div className="max-w-2xl mb-10 sm:mb-14">
        <p className="text-[11px] uppercase tracking-[0.24em] text-brand-muted mb-2">
          Mağaza &amp; İletişim
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-ink leading-tight">
          Bizi Ziyaret Edin
        </h1>
        <p className="mt-4 text-sm sm:text-base text-brand-muted font-light leading-relaxed">
          Koleksiyonumuzdaki kumaşları yakından incelemek ve kalıplarımızı deneyimlemek için
          Kahramanmaraş mağazamıza bekleriz.
        </p>
      </div>

      {/* Ana Izgara: Sol Etkileşimli Harita + Sağ Mağaza & Kanallar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* SOL TARAF (7 Sütun): Çerçeveli Etkileşimli Google Maps */}
        <div className="lg:col-span-7 bg-brand-surface border border-brand-border p-2.5 sm:p-3.5 flex flex-col">
          <div className="relative w-full flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] bg-[#efece6] overflow-hidden">
            <iframe
              title={`${brandConfig.name} Mağaza Konumu`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] border-0 grayscale-[20%] hover:grayscale-0 active:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        {/* SAĞ TARAF (5 Sütun): Adres, Saatler, Online Satış & Sosyal Medya */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          {/* Fiziksel Mağaza Kartı */}
          <div className="bg-brand-surface border border-brand-border p-7 sm:p-8 space-y-6">
            <div className="border-b border-brand-border pb-4">
              <p className="text-[10px] uppercase tracking-[0.24em] text-brand-muted mb-1">
                Fiziksel Mağaza
              </p>
              <h2 className="font-serif text-2xl text-brand-ink">
                {brandConfig.name} Kahramanmaraş
              </h2>
            </div>

            <div className="space-y-4 text-sm text-brand-ink/85">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-brand-muted" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-1">
                    Açık Adres
                  </p>
                  <p className="leading-relaxed">{storeLocation.addressText}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-2 border-t border-brand-border/60">
                <Clock className="w-4 h-4 mt-1 shrink-0 text-brand-muted" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-1">
                    Çalışma Saatleri
                  </p>
                  <p>{storeLocation.workingHours}</p>
                </div>
              </div>
            </div>

            <a
              href={storeLocation.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 border border-brand-ink text-brand-ink text-xs uppercase tracking-[0.18em] hover:bg-brand-ink hover:text-brand-bg active:bg-brand-ink active:text-brand-bg transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Yol Tarifi Al (Google Maps)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Online Satış & Sosyal Medya Kartı */}
          <div className="bg-brand-surface border border-brand-border p-7 sm:p-8 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-brand-muted">
              Online Satış &amp; Sosyal Medya
            </p>

            <div className="space-y-3">
              {/* Shopier Ana Buton (Yavaş #25F8EB geçişli) */}
              <a
                href={links.shopierStore}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-5 bg-brand-ink text-brand-bg hover:bg-[#25F8EB] hover:text-brand-ink active:bg-[#25F8EB] active:text-brand-ink text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-500 ease-in-out"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shopier Online Mağaza</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {/* Instagram Butonu (Yavaş Gradyan Geçişli) */}
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden w-full flex items-center justify-center gap-2.5 py-3.5 px-5 border border-brand-border hover:border-transparent active:border-transparent text-brand-ink hover:text-white active:text-white text-xs uppercase tracking-[0.18em] transition-colors duration-500 ease-in-out"
              >
                {/* Arka Planda Yavaşça Beliren Instagram Gradyanı */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500 ease-in-out bg-[linear-gradient(45deg,#FCAF45_0%,#F77737_25%,#E1306C_50%,#C13584_75%,#833AB4_100%)]"
                />

                {/* İçerik */}
                <InstagramIcon className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Instagram • @golfclubstore</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 opacity-70 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}