import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import './Toast.css';

export default function Toast() {
  const { toast, clearToast } = useCart();

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(clearToast, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast, clearToast]);

  if (!toast?.message) return null;

  return (
    <div className={`toast toast-${toast.type}`} key={toast.id}>
      {toast.message}
    </div>
  );
}
