import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { orderApi } from '../api/services';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function Checkout() {
  const { items, total, refreshCart } = useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (items.length === 0 && !success) {
    return (
      <div className="container empty-state">
        <p>Savatchangiz bo'sh.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Xaridni boshlash</Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await orderApi.checkout({ shippingAddress, shippingPhone });
      await refreshCart();
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Buyurtma berishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container checkout-success">
        <div className="checkout-success-icon">✓</div>
        <h1>Buyurtma qabul qilindi!</h1>
        <p>Buyurtmangiz holatini "Buyurtmalarim" bo'limidan kuzatib borishingiz mumkin.</p>
        <div className="checkout-success-actions">
          <Link to="/orders" className="btn btn-primary">Buyurtmalarimni ko'rish</Link>
          <Link to="/" className="btn btn-ghost">Xaridni davom ettirish</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container checkout-page">
      <h1>Buyurtmani rasmiylashtirish</h1>

      <div className="checkout-grid">
        <form onSubmit={handleSubmit} className="checkout-form">
          {error && <div className="error-box">{error}</div>}

          <div className="field">
            <label htmlFor="address">Yetkazib berish manzili</label>
            <textarea
              id="address"
              required
              rows={3}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Shahar, tuman, ko'cha, uy raqami"
            />
          </div>

          <div className="field">
            <label htmlFor="phone">Aloqa uchun telefon</label>
            <input
              id="phone"
              type="tel"
              required
              value={shippingPhone}
              onChange={(e) => setShippingPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Yuborilmoqda...' : 'Buyurtmani tasdiqlash'}
          </button>
        </form>

        <aside className="cart-summary">
          <h3>Buyurtma xulosasi</h3>
          {items.map((item) => (
            <div className="cart-summary-row" key={item.cart_item_id}>
              <span>{item.name} × {item.quantity}</span>
              <span className="price">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="cart-summary-total">
            <span>Jami</span>
            <span className="price">{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
