// =========================================================================
// GOLF CLUB — ANA YAPILANDIRMA DOSYASI (TEK KAYNAK)
// Dikkat: "TODO" yazan alanlar kesinleştikçe güncellenecektir.
// =========================================================================

export const brandConfig = {
  // 1. TEMEL MARKA BİLGİLERİ
  name: "GOLF CLUB",
  tagline: "Zamansız Kesim, Özgün Duruş.", // TODO: Slogan istenirse güncellenebilir
  heroEyebrow: "GOLF CLUB — KOLEKSİYON",
  heroTitle: "Klasik Çizgi, Günlük Konfor.",
  heroSubtitle:
    "Standart, keten ve non-iron kumaşlarla hazırlanan zamansız gömlek koleksiyonumuzu keşfedin.",
  logoUrl: "", // Navbar'da yazı fontu kullanılacak
  footerLogoUrl: "/logo.png", // Footer'da kullanılacak logo

  // 2. RENK PALETİ
  colors: {
    background: "#f7f5f0",
    text: "#11111f",
    accent: "", // TODO: İleride 3. bir renk eklenirse buraya işlenecek
  },

  // 3. DIŞ BAĞLANTILAR (GERÇEK LİNKLER)
  links: {
    shopierStore: "https://www.shopier.com/golfclub",
    instagram: "https://www.instagram.com/golfclubstore/",
    instagramReels: "https://www.instagram.com/golfclubstore/reels/",
    whatsappNumber: "905550000000", // TODO: MARKADAN GERÇEK WHATSAPP NUMARASI GELECEK
    whatsappMessage: "Merhaba, Golf Club web sitesindeki gömlekler hakkında bilgi almak istiyorum.",
  },

// 4. FİZİKSEL MAĞAZA & KONUM (FOOTER)
  storeLocation: {
    showLocation: true,
    addressText: "Maarif, 46000 Onikişubat/Kahramanmaraş",
    workingHours: "Pazartesi - Cumartesi: 09:30 - 19:30", // TODO: ÇALIŞMA SAATLERİ DOĞRULANACAK
    googleMapsUrl: "https://maps.app.goo.gl/fnzCCwcewWA7wxq37",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3161.552155430887!2d36.8381073!3d37.5891621!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152ddbc1ef28e16d%3A0x255329d2724fc810!2sGolf%20Club!5e0!3m2!1str!2str!4v1796607546716!5m2!1str!2str",
  },

  // 5. KATEGORİLER (Shopier ile birebir aynı)
  categories: [
    "Tüm Ürünler",
    "Standart Gömlekler",
    "Keten Gömlekler",
    "Non Iron Gömlekler",
  ],

  // 6. INSTAGRAM REELS VİTRİNİ (Test videoları — Firebase'e geçince silinecek)
  reels: [
    {
      id: 1,
      title: "Yeni Sezon Keten",
      videoUrl: "/reels/ex_reels_1.mp4",
      posterUrl: "/products/lila-keten.jpg",
      instagramUrl: "https://www.instagram.com/golfclubstore/reels/", // TODO: İlgili reel linki
    },
    {
      id: 2,
      title: "Non-Iron Serisi",
      videoUrl: "/reels/ex_reels_2.mp4",
      posterUrl: "/products/kaz-ayagi-non-iron.jpg",
      instagramUrl: "https://www.instagram.com/golfclubstore/reels/",
    },
    {
      id: 3,
      title: "Ekose Koleksiyon",
      videoUrl: "/reels/ex_reels_3.mp4",
      posterUrl: "/products/ekose-gomlek.jpg",
      instagramUrl: "https://www.instagram.com/golfclubstore/reels/",
    },
    {
      id: 4,
      title: "Golf Tailor Detaylar",
      videoUrl: "/reels/ex_reels_4.mp4",
      posterUrl: "/products/lila-keten.jpg",
      instagramUrl: "https://www.instagram.com/golfclubstore/reels/",
    },
    {
      id: 5,
      title: "Kombin Önerileri",
      videoUrl: "/reels/ex_reels_5.mp4",
      posterUrl: "/products/ekose-gomlek.jpg",
      instagramUrl: "https://www.instagram.com/golfclubstore/reels/",
    },
  ],
};