import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import toast from "react-hot-toast";

const CartContext = createContext(null);

const STORAGE_KEY = "technest_cart_v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch {
      // Storage unavailable
    }
  }, [items]);

  function addItem(product, qty = 1) {
    const existing = items.some(
      (item) => item.id === product.id
    );

    setItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + qty,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          qty,
        },
      ];
    });

    if (existing) {
      toast.success(
        `${product.name} quantity updated`,
        {
          icon: "🛒",
          id: `cart-${product.id}`,
        }
      );
    } else {
      toast.success(
        `${product.name} added to cart`,
        {
          icon: "🛒",
          id: `cart-${product.id}`,
        }
      );
    }
  }

  function removeItem(id) {
    const product = items.find(
      (item) => item.id === id
    );

    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (product) {
      toast(
        `${product.name} removed from cart`,
        {
          icon: "🗑️",
          id: `cart-remove-${id}`,
        }
      );
    }
  }

  function updateQty(id, qty) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: Math.max(1, qty),
            }
          : item
      )
    );
  }

  function clearCart() {
    setItems([]);

    toast("Cart cleared", {
      icon: "🛒",
      id: "cart-cleared",
    });
  }

  const totals = useMemo(() => {
    const count = items.reduce(
      (sum, item) => sum + item.qty,
      0
    );

    const subtotal = items.reduce(
      (sum, item) =>
        sum + item.qty * item.price,
      0
    );

    return {
      count,
      subtotal,
    };
  }, [items]);

  const value = {
    items,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    count: totals.count,
    subtotal: totals.subtotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error(
      "useCart must be used within CartProvider"
    );
  }

  return ctx;
}