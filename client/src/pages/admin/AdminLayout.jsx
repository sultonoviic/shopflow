import { NavLink, Outlet } from 'react-router-dom';
import './AdminLayout.css';

const NAV_ITEMS = [
  { to: '/admin', label: 'Bosh sahifa', end: true },
  { to: '/admin/products', label: 'Mahsulotlar' },
  { to: '/admin/orders', label: 'Buyurtmalar' },
];

export default function AdminLayout() {
  return (
    <div className="container admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin panel</h2>
        <nav>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
