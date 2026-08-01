import { useState, useEffect } from 'react';
import { orderApi } from '../../api/services';
import Spinner from '../../components/Spinner';
import './AdminShared.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

const STATUS_LABELS = {
  pending: 'Kutilmoqda',
  shipped: 'Jo\'natildi',
  delivered: 'Yetkazildi',
  cancelled: 'Bekor qilindi',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    orderApi.getAllAdmin().then(({ data }) => setOrders(data.orders)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    try {
      await orderApi.updateStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    } catch (err) {
      alert(err.response?.data?.message || 'Xatolik yuz berdi');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <h1 className="admin-title">Buyurtmalar</h1>

      {orders.length === 0 ? (
        <p className="admin-empty">Hozircha buyurtmalar yo'q.</p>
      ) : (
        <div className="admin-panel" style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th><th>Mijoz</th><th>Sana</th><th>Summa</th><th>Holat</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.full_name}<br /><span style={{ fontSize: 12, color: 'var(--muted)' }}>{o.email}</span></td>
                  <td>{new Date(o.created_at).toLocaleDateString('uz-UZ')}</td>
                  <td className="price">{formatPrice(o.total_amount)}</td>
                  <td>
                    <select className="status-select" value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)}>
                      {Object.entries(STATUS_LABELS).map(([val, label]) => (
                        <option key={val} value={val}>{label}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
