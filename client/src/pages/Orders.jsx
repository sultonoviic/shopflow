import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../api/services';
import Spinner from '../components/Spinner';
import './Orders.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

const STATUS_LABELS = {
  pending: 'Kutilmoqda',
  shipped: 'Jo\'natildi',
  delivered: 'Yetkazildi',
  cancelled: 'Bekor qilindi',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi.getMyOrders().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full />;

  if (orders.length === 0) {
    return (
      <div className="container empty-state">
        <p>Hali buyurtmalaringiz yo'q.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Xaridni boshlash</Link>
      </div>
    );
  }

  return (
    <div className="container orders-page">
      <h1>Buyurtmalarim</h1>

      <div className="orders-list">
        {orders.map((o) => (
          <div className="order-card" key={o.id}>
            <div className="order-card-header">
              <div>
                <span className="order-id">Buyurtma #{o.id}</span>
                <span className="order-date">{new Date(o.created_at).toLocaleDateString('uz-UZ')}</span>
              </div>
              <span className={`badge status-${o.status}`}>{STATUS_LABELS[o.status] || o.status}</span>
            </div>

            <div className="order-items">
              {o.items.map((it) => (
                <div className="order-item-row" key={it.id}>
                  <span>{it.product_name} × {it.quantity}</span>
                  <span className="price">{formatPrice(it.price * it.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="order-card-footer">
              <span>Yetkazish: {o.shipping_address}</span>
              <span className="price">Jami: {formatPrice(o.total_amount)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
