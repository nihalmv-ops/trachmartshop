import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";

const CompareContext = createContext(null);

const STORAGE_KEY = "technest_compare";

export function CompareProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Save comparison products
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  // Add product
  function addToCompare(product) {
    if (!product?.id) {
      return;
    }

    setItems((prev) => {
      // Already added
      if (prev.some((item) => item.id === product.id)) {
        return prev;
      }

      // Maximum 3
      if (prev.length >= 3) {
        return prev;
      }

      return [...prev, product];
    });
  }

  // Remove product
  function removeFromCompare(productId) {
    setItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  }

  // Clear all
  function clearCompare() {
    setItems([]);
  }

  // Check product
  function isInCompare(productId) {
    return items.some(
      (item) => item.id === productId
    );
  }

  const value = useMemo(
    () => ({
      items,
      products: items,

      count: items.length,

      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
    }),
    [items]
  );

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error(
      "useCompare must be used within CompareProvider"
    );
  }

  return context;
}