import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function Cart() {
  const { items, total, updateItem, removeItem } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <p>Savatchangiz bo'sh.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Xaridni boshlash</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Savatcha</h1>

      <div className="cart-grid">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.cart_item_id}>
              <img src={item.image_url || 'https://placehold.co/80x80?text=SF'} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <span className="price">{formatPrice(item.price)}</span>
              </div>
              <div className="qty-control">
                <button onClick={() => updateItem(item.cart_item_id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item.cart_item_id, item.quantity + 1)} disabled={item.quantity >= item.stock}>+</button>
              </div>
              <span className="price cart-item-subtotal">{formatPrice(item.price * item.quantity)}</span>
              <button className="cart-item-remove" onClick={() => removeItem(item.cart_item_id)} aria-label="O'chirish">✕</button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Xulosa</h3>
          <div className="cart-summary-row">
            <span>Jami mahsulot</span>
            <span>{items.reduce((s, i) => s + i.quantity, 0)} dona</span>
          </div>
          <div className="cart-summary-total">
            <span>Jami summa</span>
            <span className="price">{formatPrice(total)}</span>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/checkout')}>
            Buyurtma berish
          </button>
        </aside>
      </div>
    </div>
  );
}
