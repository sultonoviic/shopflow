import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">SF</span>
          <span className="brand-name">ShopFlow</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Mahsulotlar</Link>
          {user && <Link to="/orders" onClick={() => setMenuOpen(false)}>Buyurtmalarim</Link>}
          {isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin panel</Link>}
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link" aria-label="Savatcha">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2.5 2.5h2l2.7 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21.5 7H6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
            </svg>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.fullName.split(' ')[0]}</span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Chiqish</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Kirish</Link>
          )}

          <button className="menu-toggle" onClick={() => setMenuOpen((v) => !v)} aria-label="Menyu" aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
