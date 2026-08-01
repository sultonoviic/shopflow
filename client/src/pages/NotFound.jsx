import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container empty-state" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ fontSize: 64, fontWeight: 800, color: 'var(--orange)' }}>404</h1>
      <p>Sahifa topilmadi.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Bosh sahifaga qaytish</Link>
    </div>
  );
}
