import { useState } from 'react';
import { productApi } from '../../api/services';

export default function ProductFormModal({ product, categories, onClose, onSaved }) {
  const isEditing = Boolean(product);
  const [form, setForm] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    stock: product?.stock ?? 0,
    categoryId: product?.category_id || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.price) {
      setError('Mahsulot nomi va narxi majburiy');
      return;
    }

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('stock', form.stock);
      if (form.categoryId) fd.append('categoryId', form.categoryId);
      if (imageFile) fd.append('image', imageFile);

      if (isEditing) {
        await productApi.update(product.id, fd);
      } else {
        await productApi.create(fd);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Saqlashda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{isEditing ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}</h2>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Nomi</label>
            <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>

          <div className="field">
            <label htmlFor="description">Tavsif</label>
            <textarea id="description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="price">Narx (so'm)</label>
              <input id="price" type="number" min="0" step="1000" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="stock">Ombordagi soni</label>
              <input id="stock" type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="categoryId">Kategoriya</label>
            <select id="categoryId" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="">Tanlanmagan</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="image">Rasm {isEditing && '(o\'zgartirmasangiz, eskisi qoladi)'}</label>
            <input id="image" type="file" accept="image/png, image/jpeg, image/webp" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Bekor qilish</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
