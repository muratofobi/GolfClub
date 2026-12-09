import { MapPin, Clock, ArrowUpRight, ShoppingBag } from "lucide-react";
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

export default function Footer() {
  return (
    <footer id="iletisim" className="bg-brand-ink text-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-brand-bg/15">
          {/* 1. Marka */}
          <div className="flex items-center">
            {brandConfig.footerLogoUrl ? (
              <img
                src={brandConfig.footerLogoUrl}
                alt={`${brandConfig.name} Logo`}
                className="h-20 sm:h-24 w-auto object-contain object-left brightness-0 invert opacity-95"
              />
            ) : (
              <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.16em]">
                {brandConfig.name}
              </h2>
            )}
          </div>

          {/* 2. Online Satış & İletişim ve Sosyal Medya */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-bg/60">
                Online Satış
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={brandConfig.links.shopierStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-brand-bg/90 hover:text-[#25F8EB] active:text-[#25F8EB] transition-colors duration-500 ease-in-out"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Shopier Online Mağaza</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-bg/60">
                İletişim ve Sosyal Medya
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={brandConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-brand-bg/90 transition-colors duration-500 ease-in-out"
                  >
                    <InstagramIcon className="w-4 h-4 transition-colors duration-500 ease-in-out group-hover:text-[#F77737] group-active:text-[#F77737]" />

                    <span className="relative inline-block">
                      <span className="transition-opacity duration-500 ease-in-out group-hover:opacity-0 group-active:opacity-0">
                        Instagram
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500 ease-in-out bg-[linear-gradient(45deg,#FCAF45_0%,#F77737_25%,#E1306C_50%,#C13584_75%,#833AB4_100%)] bg-clip-text text-transparent"
                      >
                        Instagram
                      </span>
                    </span>

                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:text-[#C13584] group-active:opacity-100 group-active:text-[#C13584]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. Fiziksel Mağaza & Tek Tık Google Maps */}
          {brandConfig.storeLocation.showLocation && (
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-bg/60">
                Fiziksel Mağaza
              </h3>
              <div className="space-y-2.5 text-sm text-brand-bg/80 font-light">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{brandConfig.storeLocation.addressText}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{brandConfig.storeLocation.workingHours}</span>
                </p>
              </div>
              <a
                href={brandConfig.storeLocation.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 border border-brand-bg/30 text-xs uppercase tracking-[0.16em] hover:bg-brand-bg hover:text-brand-ink active:bg-brand-bg active:text-brand-ink transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Yol Tarifi Al (Google Maps)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Alt Telif & İmza */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-bg/50">
          <p>© {new Date().getFullYear()} {brandConfig.name}. Tüm hakları saklıdır.</p>
          <p className="text-[11px] tracking-wider text-brand-bg/40">by MCO Soft</p>
        </div>
      </div>
    </footer>
  );
}