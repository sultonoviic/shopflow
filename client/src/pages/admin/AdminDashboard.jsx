import { useState, useEffect } from 'react';
import { adminApi } from '../../api/services';
import Spinner from '../../components/Spinner';
import './AdminShared.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStats().then(({ data }) => setStats(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full />;
  if (!stats) return null;

  return (
    <div>
      <h1 className="admin-title">Bosh sahifa</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-label">Mahsulotlar</div>
          <div className="stat-card-value">{stats.totalProducts}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Mijozlar</div>
          <div className="stat-card-value">{stats.totalCustomers}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Buyurtmalar</div>
          <div className="stat-card-value">{stats.totalOrders}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">Umumiy daromad</div>
          <div className="stat-card-value" style={{ fontSize: 20 }}>{formatPrice(stats.totalRevenue)}</div>
        </div>
      </div>
    </div>
  );
}
