import { useCallback, useState, useEffect } from 'react';

interface UseCartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export const useCart = () => {
  const [items, setItems] = useState<UseCartItem[]>([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load cart from localStorage:', e);
      }
    }
  }, []);

  // Save to localStorage
  const saveToStorage = useCallback((newItems: UseCartItem[]) => {
    localStorage.setItem('cart', JSON.stringify(newItems));
  }, []);

  const addItem = useCallback(
    (item: UseCartItem) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === item.productId);
        if (existing) {
          const updated = prev.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          );
          saveToStorage(updated);
          return updated;
        }
        const updated = [...prev, item];
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const removeItem = useCallback(
    (productId: number) => {
      setItems((prev) => {
        const updated = prev.filter((i) => i.productId !== productId);
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      setItems((prev) => {
        const updated = prev.map((i) =>
          i.productId === productId ? { ...i, quantity } : i
        );
        saveToStorage(updated);
        return updated;
      });
    },
    [saveToStorage]
  );

  const clear = useCallback(() => {
    setItems([]);
    localStorage.removeItem('cart');
  }, []);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const count = items.reduce((acc, item) => acc + item.quantity, 0);

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    total,
    count,
  };
};
