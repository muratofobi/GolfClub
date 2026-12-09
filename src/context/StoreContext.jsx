import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { fetchProducts, fetchReels } from "../services/storeService";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshStore = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodList, reelList] = await Promise.all([
        fetchProducts(),
        fetchReels(),
      ]);
      // Ön yüzde yalnızca aktif ürünler ve videolar gösterilir
      setProducts(prodList.filter((item) => item.active !== false));
      setReels(reelList.filter((item) => item.active !== false));
    } catch (err) {
      setError(err.message || "Veriler yüklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshStore();
  }, [refreshStore]);

  return (
    <StoreContext.Provider
      value={{ products, reels, loading, error, refreshStore }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore, StoreProvider içinde kullanılmalıdır.");
  }
  return ctx;
}