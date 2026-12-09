import { useState, useEffect, useMemo } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Upload,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  X,
  Loader2,
  Film,
  Package,
} from "lucide-react";
import { auth } from "../lib/firebase";
import { brandConfig } from "../config/brandConfig";
import { useStore } from "../context/StoreContext";
import {
  uploadImageToCloudinary,
  uploadVideoToCloudinary,
} from "../utils/imageUpload";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchReels,
  createReel,
  updateReel,
  deleteReel,
} from "../services/storeService";
import "../styles/Admin.css";

const CATEGORY_DEFAULT_DESCRIPTIONS = {
  standart: `Şık ve doğal dokusuyla öne çıkan GOLF erkek gömlek, zamansız tasarımı ve rahat kullanımıyla gardırobun vazgeçilmez parçalarından biridir. %100 cotton (pamuk) kumaştan üretilmiştir.
Klasik yaka, uzun kol ve düğmeli manşet detayları sayesinde hem günlük hem de klasik kombinlere kolayca uyum sağlar. Doğal kumaş yapısı ile gün boyu konforlu bir kullanım sunar.
Öne Çıkan Özellikler:
- %100 Cotton (Pamuk) kumaş
- Klasik yaka
- Uzun kollu ve düğmeli manşet
- Şık ve zamansız tasarım
- Günlük ve klasik kombinlere uygun
- Konforlu ve rahat kullanım`,

  keten: `Zarif ve doğal dokusuyla öne çıkan GOLF erkek gömlek, şık ve ferah bir görünüm sunar. %100 cotton (pamuk) kumaştan üretilen gömlek; günlük kullanım, iş hayatı ve özel kombinler için ideal bir tercihtir.
Klasik yaka, uzun kol ve düğmeli manşet detaylarıyla zamansız bir stil sunarken, doğal kumaş dokusuyla konforlu bir kullanım sağlar.
Öne Çıkan Özellikler:
- %100 Cotton (Pamuk) kumaş
- Keten görünümlü doğal doku
- Klasik yaka
- Uzun kollu ve düğmeli manşet
- Günlük ve klasik kombinlere uygun
- Şık ve rahat kullanım`,

  nonIron: `%100 pamuk kumaştan üretilen Non Iron Erkek Gömlek, özel Non Iron dikim teknikleri ve tela yapışmaları kullanılarak, özel preslerle üretilmiştir.
Kırışıklığa karşı dayanıklı yapısı sayesinde daha az ütü ihtiyacı sunar. İnce çizgili şık tasarımı ile hem iş hayatında hem de günlük kombinlerde zarif ve düzenli bir görünüm sağlar.
Öne Çıkan Özellikler:
- %100 pamuk kumaş
- Non Iron teknoloji
- Özel pres ve tela uygulaması
- Kırışıklığa dayanıklı yapı
- Şık ve modern çizgili tasarım
- Günlük ve resmi kullanıma uygun`,
};

const getDefaultDescription = (category = "") => {
  const normalized = category.toLocaleLowerCase("tr-TR").trim();
  if (normalized.includes("keten")) return CATEGORY_DEFAULT_DESCRIPTIONS.keten;
  if (
    normalized.includes("non-iron") ||
    normalized.includes("non iron") ||
    normalized.includes("noniron")
  ) {
    return CATEGORY_DEFAULT_DESCRIPTIONS.nonIron;
  }
  return CATEGORY_DEFAULT_DESCRIPTIONS.standart;
};

const EMPTY_PRODUCT = {
  name: "",
  category: "",
  fit: "",
  fabric: "",
  shopierUrl: "",
  description: "",
  images: [],
  active: true,
};

const EMPTY_REEL = {
  title: "",
  instagramUrl: "",
  videoUrl: "",
  active: true,
};

const buildProductPayload = (src, activeOverride) => ({
  name: (src.name || "").trim(),
  category: (src.category || "").trim(),
  fit: (src.fit || "").trim(),
  fabric: (src.fabric || "").trim(),
  shopierUrl: (src.shopierUrl || "").trim(),
  description: (src.description || "").trim(),
  images: src.images || [],
  active: Boolean(activeOverride ?? src.active),
});

export default function Admin() {
  const { refreshStore } = useStore();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [reels, setReels] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const productCategories = useMemo(
    () => brandConfig.categories.filter((c) => c !== "Tüm Ürünler"),
    []
  );
  const initialCategory = productCategories[0] || "";

  const [productForm, setProductForm] = useState({
    ...EMPTY_PRODUCT,
    category: initialCategory,
    description: getDefaultDescription(initialCategory),
  });
  const [editingProductId, setEditingProductId] = useState(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  const [reelForm, setReelForm] = useState(EMPTY_REEL);
  const [editingReelId, setEditingReelId] = useState(null);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [savingReel, setSavingReel] = useState(false);

  const updateProductField = (patch) =>
    setProductForm((prev) => ({ ...prev, ...patch }));
  const updateReelField = (patch) =>
    setReelForm((prev) => ({ ...prev, ...patch }));

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback({ type: "", message: "" }), 5000);
  };

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
  }, []);

  const loadAllData = async () => {
    setDataLoading(true);
    try {
      const [prodList, reelList] = await Promise.all([
        fetchProducts(),
        fetchReels(),
      ]);
      setProducts(prodList);
      setReels(reelList);
    } catch (err) {
      showFeedback("error", "Veriler yüklenemedi: " + err.message);
    } finally {
      setDataLoading(false);
    }
  };

  const syncAll = () => Promise.all([loadAllData(), refreshStore()]);

  useEffect(() => {
    if (user) loadAllData();
  }, [user]);

  // --- GİRİŞ / ÇIKIŞ ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      await signInWithEmailAndPassword(
        auth,
        loginForm.email.trim(),
        loginForm.password
      );
    } catch {
      setLoginError("E-posta veya şifre hatalı.");
    } finally {
      setLoggingIn(false);
    }
  };

  // --- ÜRÜN İŞLEMLERİ ---
  const handleCategoryChange = (nextCategory) => {
    setProductForm((prev) => {
      const isUntouched =
        !prev.description.trim() ||
        prev.description.trim() === getDefaultDescription(prev.category);

      return {
        ...prev,
        category: nextCategory,
        description: isUntouched
          ? getDefaultDescription(nextCategory)
          : prev.description,
      };
    });
  };

  const handleProductImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (productForm.images.length + files.length > 10) {
      showFeedback("error", "Bir ürüne en fazla 10 görsel ekleyebilirsiniz.");
      return;
    }

    setUploadingImages(true);
    try {
      const uploadedUrls = [];
      for (const file of files) {
        uploadedUrls.push(
          await uploadImageToCloudinary(file, "golfclub/products")
        );
      }
      setProductForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      showFeedback(
        "success",
        `${uploadedUrls.length} görsel WebP olarak sıkıştırılıp yüklendi.`
      );
    } catch (err) {
      showFeedback("error", err.message || "Görsel yüklenemedi.");
    } finally {
      setUploadingImages(false);
      e.target.value = "";
    }
  };

  const moveImage = (index, direction) => {
    setProductForm((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.images.length) return prev;
      const imgs = [...prev.images];
      [imgs[index], imgs[target]] = [imgs[target], imgs[index]];
      return { ...prev, images: imgs };
    });
  };

  const removeImage = (index) => {
    setProductForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const resetProductForm = () => {
    setProductForm({
      ...EMPTY_PRODUCT,
      category: initialCategory,
      description: getDefaultDescription(initialCategory),
    });
    setEditingProductId(null);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const payload = buildProductPayload(productForm);

    if (payload.name.length < 2) {
      return showFeedback("error", "Ürün adı en az 2 karakter olmalıdır.");
    }
    if (!payload.images.length) {
      return showFeedback("error", "En az 1 ürün fotoğrafı yüklemelisiniz.");
    }

    setSavingProduct(true);
    try {
      if (editingProductId) {
        await updateProduct(editingProductId, payload);
        showFeedback("success", "Ürün güncellendi.");
      } else {
        await createProduct(payload);
        showFeedback("success", "Yeni ürün eklendi.");
      }
      resetProductForm();
      await syncAll();
    } catch (err) {
      showFeedback("error", "Kayıt hatası: " + err.message);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleEditProduct = (product) => {
    const cat = product.category || initialCategory;
    setEditingProductId(product.id);
    setProductForm({
      name: product.name || "",
      category: cat,
      fit: product.fit || "",
      fabric: product.fabric || "",
      shopierUrl: product.shopierUrl || "",
      description: product.description || getDefaultDescription(cat),
      images: product.images || [],
      active: product.active !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleProductActive = async (product) => {
    try {
      await updateProduct(
        product.id,
        buildProductPayload(product, !product.active)
      );
      await syncAll();
    } catch (err) {
      showFeedback("error", "Durum güncellenemedi: " + err.message);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`"${product.name}" ürününü silmek istediğinize emin misiniz?`)) {
      return;
    }
    try {
      await deleteProduct(product.id);
      if (editingProductId === product.id) resetProductForm();
      showFeedback("success", "Ürün silindi.");
      await syncAll();
    } catch (err) {
      showFeedback("error", "Silme hatası: " + err.message);
    }
  };

  // --- REELS İŞLEMLERİ ---
  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingVideo(true);
    try {
      const url = await uploadVideoToCloudinary(file, "golfclub/reels");
      updateReelField({ videoUrl: url });
      showFeedback("success", "Video başarıyla yüklendi.");
    } catch (err) {
      showFeedback("error", err.message || "Video yüklenemedi.");
    } finally {
      setUploadingVideo(false);
      e.target.value = "";
    }
  };

  const resetReelForm = () => {
    setReelForm(EMPTY_REEL);
    setEditingReelId(null);
  };

  const handleSaveReel = async (e) => {
    e.preventDefault();
    const payload = {
      title: reelForm.title.trim(),
      instagramUrl: reelForm.instagramUrl.trim(),
      videoUrl: reelForm.videoUrl.trim(),
      active: Boolean(reelForm.active),
    };

    if (!payload.title || !payload.instagramUrl) {
      return showFeedback("error", "Başlık ve Instagram linki zorunludur.");
    }
    if (!payload.videoUrl) {
      return showFeedback("error", "Lütfen bir Reels videosu yükleyin.");
    }

    setSavingReel(true);
    try {
      if (editingReelId) {
        await updateReel(editingReelId, payload);
        showFeedback("success", "Video güncellendi.");
      } else {
        await createReel(payload);
        showFeedback("success", "Yeni video eklendi.");
      }
      resetReelForm();
      await syncAll();
    } catch (err) {
      showFeedback("error", "Video kaydedilemedi: " + err.message);
    } finally {
      setSavingReel(false);
    }
  };

  const handleEditReel = (reel) => {
    setEditingReelId(reel.id);
    setReelForm({
      title: reel.title || "",
      instagramUrl: reel.instagramUrl || "",
      videoUrl: reel.videoUrl || "",
      active: reel.active !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteReel = async (reel) => {
    if (!window.confirm(`"${reel.title}" videosunu silmek istediğinize emin misiniz?`)) {
      return;
    }
    try {
      await deleteReel(reel.id);
      if (editingReelId === reel.id) resetReelForm();
      showFeedback("success", "Video silindi.");
      await syncAll();
    } catch (err) {
      showFeedback("error", "Silme hatası: " + err.message);
    }
  };

  if (authLoading) {
    return (
      <div className="admin-loading">
        <Loader2 className="admin-spin" size={24} />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="admin-login-section">
        <div className="admin-login-card">
          <p className="admin-eyebrow">{brandConfig.name}</p>
          <h1 className="admin-title" style={{ marginBottom: "1.5rem" }}>
            Yönetim Paneli
          </h1>

          <form onSubmit={handleLogin} className="admin-list">
            <div>
              <label className="admin-label">E-posta</label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm((f) => ({ ...f, email: e.target.value }))
                }
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Şifre</label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm((f) => ({ ...f, password: e.target.value }))
                }
                className="admin-input"
              />
            </div>

            {loginError && (
              <p
                className="admin-feedback admin-feedback--error"
                style={{ marginBottom: 0 }}
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="admin-btn-primary"
            >
              {loggingIn ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-section">
      <div className="admin-header">
        <div>
          <p className="admin-eyebrow">Yönetim Paneli • {user.email}</p>
          <h1 className="admin-title">{brandConfig.name} Katalog</h1>
        </div>

        <button
          type="button"
          onClick={() => signOut(auth)}
          className="admin-btn-outline"
        >
          <LogOut size={14} />
          <span>Çıkış Yap</span>
        </button>
      </div>

      {feedback.message && (
        <div
          className={`admin-feedback ${
            feedback.type === "error"
              ? "admin-feedback--error"
              : "admin-feedback--success"
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="admin-tabs">
        <button
          type="button"
          onClick={() => setActiveTab("products")}
          className={`admin-tab ${
            activeTab === "products" ? "admin-tab--active" : ""
          }`}
        >
          <Package size={14} />
          <span>Ürünler ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reels")}
          className={`admin-tab ${
            activeTab === "reels" ? "admin-tab--active" : ""
          }`}
        >
          <Film size={14} />
          <span>Reels &amp; Videolar ({reels.length})</span>
        </button>
      </div>

      {activeTab === "products" && (
        <div className="admin-grid">
          <form onSubmit={handleSaveProduct} className="admin-form-card">
            <div className="admin-form-header">
              <h2 className="admin-form-title">
                {editingProductId ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
              </h2>
              {editingProductId && (
                <button
                  type="button"
                  onClick={resetProductForm}
                  className="admin-cancel-link"
                >
                  İptal
                </button>
              )}
            </div>

            <div>
              <label className="admin-label">Ürün Adı *</label>
              <input
                type="text"
                required
                maxLength={140}
                value={productForm.name}
                onChange={(e) => updateProductField({ name: e.target.value })}
                placeholder="Örn: İtalyan Keten Beyaz Gömlek"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Kategori *</label>
              <select
                value={productForm.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="admin-select"
              >
                {productCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-field-row">
              <div>
                <label className="admin-label">Kalıp (Fit)</label>
                <input
                  type="text"
                  maxLength={60}
                  value={productForm.fit}
                  onChange={(e) => updateProductField({ fit: e.target.value })}
                  placeholder="Örn: Slim Fit"
                  className="admin-input"
                />
              </div>

              <div>
                <label className="admin-label">Kumaş</label>
                <input
                  type="text"
                  maxLength={100}
                  value={productForm.fabric}
                  onChange={(e) =>
                    updateProductField({ fabric: e.target.value })
                  }
                  placeholder="Örn: %100 Pamuk"
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label className="admin-label">Shopier Ürün Linki *</label>
              <input
                type="url"
                required
                maxLength={500}
                value={productForm.shopierUrl}
                onChange={(e) =>
                  updateProductField({ shopierUrl: e.target.value })
                }
                placeholder="https://www.shopier.com/..."
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Açıklama</label>
              <textarea
                rows={10}
                maxLength={1500}
                value={productForm.description}
                onChange={(e) =>
                  updateProductField({ description: e.target.value })
                }
                className="admin-textarea"
              />
            </div>

            <div>
              <label className="admin-label">
                Ürün Fotoğrafları (Maks. 10 • Otomatik WebP, 5 MB Sınır)
              </label>

              <label className="admin-upload-box">
                {uploadingImages ? (
                  <>
                    <Loader2 className="admin-spin" size={16} />
                    <span>WebP Dönüştürülüyor &amp; Yükleniyor...</span>
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    <span>Fotoğraf Seç</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  multiple
                  disabled={uploadingImages}
                  onChange={handleProductImagesUpload}
                  className="admin-hidden-input"
                />
              </label>

              {productForm.images.length > 0 && (
                <div className="admin-thumb-grid">
                  {productForm.images.map((url, idx) => (
                    <div key={url + idx} className="admin-thumb-item">
                      <img src={url} alt={`Görsel ${idx + 1}`} />
                      {idx === 0 && (
                        <span className="admin-thumb-badge">Kapak</span>
                      )}
                      {idx === 1 && (
                        <span className="admin-thumb-badge admin-thumb-badge--secondary">
                          Hover
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="admin-thumb-remove"
                      >
                        <X size={12} />
                      </button>
                      <div className="admin-thumb-arrows">
                        <button
                          type="button"
                          onClick={() => moveImage(idx, -1)}
                          disabled={idx === 0}
                          className="admin-thumb-arrow"
                        >
                          <ArrowLeft size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(idx, 1)}
                          disabled={idx === productForm.images.length - 1}
                          className="admin-thumb-arrow"
                        >
                          <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={productForm.active}
                onChange={(e) =>
                  updateProductField({ active: e.target.checked })
                }
              />
              <span>Sitede aktif olarak göster</span>
            </label>

            <button
              type="submit"
              disabled={savingProduct || uploadingImages}
              className="admin-btn-primary"
            >
              <Plus size={16} />
              <span>
                {savingProduct
                  ? "Kaydediliyor..."
                  : editingProductId
                  ? "Değişiklikleri Kaydet"
                  : "Ürünü Yayınla"}
              </span>
            </button>
          </form>

          <div className="admin-list">
            {dataLoading ? (
              <div className="admin-loading" style={{ minHeight: "10rem" }}>
                <Loader2 className="admin-spin" size={20} />
              </div>
            ) : products.length === 0 ? (
              <div className="admin-empty">
                Firestore veritabanında henüz ürün yok. Soldaki formdan ilk
                ürünü ekleyebilirsin.
              </div>
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  className={`admin-item-card ${
                    !product.active ? "admin-item-card--inactive" : ""
                  }`}
                >
                  <div className="admin-item-media">
                    {product.images?.[0] && (
                      <img src={product.images[0]} alt={product.name} />
                    )}
                  </div>

                  <div className="admin-item-info">
                    <p className="admin-item-meta">
                      {product.category} {!product.active && "• PASİF"}
                    </p>
                    <h3 className="admin-item-name">{product.name}</h3>
                    <p className="admin-item-sub">
                      {[product.fit, product.fabric].filter(Boolean).join(" • ")}
                    </p>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      type="button"
                      onClick={() => handleToggleProductActive(product)}
                      title={product.active ? "Pasife al" : "Aktif et"}
                      className="admin-icon-btn"
                    >
                      {product.active ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEditProduct(product)}
                      title="Düzenle"
                      className="admin-icon-btn"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product)}
                      title="Sil"
                      className="admin-icon-btn admin-icon-btn--danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === "reels" && (
        <div className="admin-grid">
          <form onSubmit={handleSaveReel} className="admin-form-card">
            <div className="admin-form-header">
              <h2 className="admin-form-title">
                {editingReelId ? "Videoyu Düzenle" : "Yeni Reels Ekle"}
              </h2>
              {editingReelId && (
                <button
                  type="button"
                  onClick={resetReelForm}
                  className="admin-cancel-link"
                >
                  İptal
                </button>
              )}
            </div>

            <div>
              <label className="admin-label">Video Başlığı *</label>
              <input
                type="text"
                required
                maxLength={120}
                value={reelForm.title}
                onChange={(e) => updateReelField({ title: e.target.value })}
                placeholder="Örn: Keten Koleksiyonu Çekim"
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Instagram Reels Linki *</label>
              <input
                type="url"
                required
                maxLength={500}
                value={reelForm.instagramUrl}
                onChange={(e) =>
                  updateReelField({ instagramUrl: e.target.value })
                }
                placeholder="https://www.instagram.com/reel/..."
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">
                Reels Videosu (.mp4 / .mov • Maks. 25 MB) *
              </label>

              <label className="admin-upload-box">
                {uploadingVideo ? (
                  <>
                    <Loader2 className="admin-spin" size={16} />
                    <span>Video Yükleniyor...</span>
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    <span>
                      {reelForm.videoUrl ? "Videoyu Değiştir" : "Video Seç"}
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm"
                  disabled={uploadingVideo}
                  onChange={handleVideoUpload}
                  className="admin-hidden-input"
                />
              </label>

              {reelForm.videoUrl && (
                <div className="admin-video-preview">
                  <video
                    src={reelForm.videoUrl}
                    muted
                    playsInline
                    preload="metadata"
                  />
                  <button
                    type="button"
                    onClick={() => updateReelField({ videoUrl: "" })}
                    className="admin-thumb-remove"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
            </div>

            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={reelForm.active}
                onChange={(e) => updateReelField({ active: e.target.checked })}
              />
              <span>Sitede aktif olarak göster</span>
            </label>

            <button
              type="submit"
              disabled={savingReel || uploadingVideo}
              className="admin-btn-primary"
            >
              <Plus size={16} />
              <span>
                {savingReel
                  ? "Kaydediliyor..."
                  : editingReelId
                  ? "Değişiklikleri Kaydet"
                  : "Reels Ekle"}
              </span>
            </button>
          </form>

          <div className="admin-list">
            {reels.length === 0 ? (
              <div className="admin-empty">
                Firestore veritabanında henüz video yok.
              </div>
            ) : (
              reels.map((reel) => (
                <div
                  key={reel.id}
                  className={`admin-item-card ${
                    !reel.active ? "admin-item-card--inactive" : ""
                  }`}
                >
                  <div className="admin-item-media admin-item-media--reel">
                    {reel.videoUrl && (
                      <video
                        src={reel.videoUrl}
                        muted
                        playsInline
                        preload="metadata"
                      />
                    )}
                  </div>

                  <div className="admin-item-info">
                    <h3 className="admin-item-name">{reel.title}</h3>
                    <p className="admin-item-sub">{reel.instagramUrl}</p>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      type="button"
                      onClick={() => handleEditReel(reel)}
                      className="admin-icon-btn"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteReel(reel)}
                      className="admin-icon-btn admin-icon-btn--danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}