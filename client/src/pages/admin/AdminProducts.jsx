import { useState, useEffect, useCallback } from 'react';
import { productApi } from '../../api/services';
import Spinner from '../../components/Spinner';
import ProductFormModal from './ProductFormModal';
import './AdminShared.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await productApi.getAll({ search, limit: 100 });
      setProducts(data.products);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    productApi.getCategories().then(({ data }) => setCategories(data.categories));
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [loadProducts]);

  const handleDelete = async (id) => {
    if (!window.confirm('O\'chirishni tasdiqlaysizmi?')) return;
    setDeletingId(id);
    try {
      await productApi.remove(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <h1 className="admin-title">Mahsulotlar</h1>

      <div className="admin-toolbar">
        <input type="text" placeholder="Qidirish..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="btn btn-primary" onClick={() => { setEditingProduct(null); setModalOpen(true); }}>+ Yangi mahsulot</button>
      </div>

      {loading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <p className="admin-empty">Mahsulot topilmadi.</p>
      ) : (
        <div className="admin-panel" style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Rasm</th><th>Nomi</th><th>Kategoriya</th><th>Narx</th><th>Ombor</th><th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><img src={p.image_url || 'https://placehold.co/44x44?text=SF'} alt={p.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }} /></td>
                  <td>{p.name}</td>
                  <td>{p.category_name || '—'}</td>
                  <td className="price">{formatPrice(p.price)}</td>
                  <td><span className={`badge ${p.stock <= 5 ? 'status-cancelled' : ''}`}>{p.stock}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => { setEditingProduct(p); setModalOpen(true); }}>Tahrirlash</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)} disabled={deletingId === p.id}>
                        {deletingId === p.id ? '...' : 'O\'chirish'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <ProductFormModal
          product={editingProduct}
          categories={categories}
          onClose={() => setModalOpen(false)}
          onSaved={() => { setModalOpen(false); loadProducts(); }}
        />
      )}
    </div>
  );
}
