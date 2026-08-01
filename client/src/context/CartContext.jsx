import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartApi } from '../api/services';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);
  const clearToast = useCallback(() => setToast(null), []);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      setTotal(0);
      setItemCount(0);
      return;
    }
    try {
      const { data } = await cartApi.get();
      setItems(data.items);
      setTotal(data.total);
      setItemCount(data.itemCount);
    } catch {
      // sessiya tugagan bo'lishi mumkin, jim o'tkazamiz
    }
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = useCallback(
    async (productId, quantity = 1) => {
      if (!user) {
        showToast('Savatchaga qo\'shish uchun tizimga kiring', 'error');
        return;
      }
      try {
        await cartApi.add(productId, quantity);
        await refreshCart();
        showToast('Savatchaga qo\'shildi');
      } catch (err) {
        showToast(err.response?.data?.message || 'Xatolik yuz berdi', 'error');
      }
    },
    [user, refreshCart, showToast]
  );

  const updateItem = useCallback(
    async (id, quantity) => {
      try {
        await cartApi.update(id, quantity);
        await refreshCart();
      } catch (err) {
        showToast(err.response?.data?.message || 'Xatolik', 'error');
      }
    },
    [refreshCart, showToast]
  );

  const removeItem = useCallback(
    async (id) => {
      try {
        await cartApi.remove(id);
        await refreshCart();
      } catch (err) {
        showToast(err.response?.data?.message || 'Xatolik', 'error');
      }
    },
    [refreshCart, showToast]
  );

  return (
    <CartContext.Provider value={{ items, total, itemCount, addItem, updateItem, removeItem, refreshCart, toast, showToast, clearToast }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
