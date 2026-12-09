import { brandConfig } from "../config/brandConfig";

const SHOPIER_LETTERS = "Shopier".split("");

export default function HeroBanner() {
  return (
    <section className="border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-brand-muted mb-5">
            {brandConfig.heroEyebrow}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-brand-ink leading-[1.08] mb-6">
            {brandConfig.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl mx-auto mb-12 font-light">
            {brandConfig.heroSubtitle}
          </p>

          {/* Tam Ortalanmış, Serbest Animasyonlu Shopier Wordmark */}
          <div className="flex items-center justify-center">
            <a
              href={brandConfig.links.shopierStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center py-2 text-brand-ink hover:text-[#25F8EB] active:text-[#25F8EB] transition-colors duration-500 ease-in-out"
            >
              <span
                style={{ fontFamily: "'Poppins', sans-serif" }}
                className="inline-flex items-baseline text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-none"
                aria-label="Shopier"
              >
                {SHOPIER_LETTERS.map((letter, idx) => (
                  <span
                    key={idx}
                    className="shopier-letter"
                    style={{ animationDelay: `${idx * 140}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}