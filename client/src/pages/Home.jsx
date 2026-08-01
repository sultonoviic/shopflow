import { useState, useEffect, useCallback } from 'react';
import { productApi } from '../api/services';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import './Home.css';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    productApi.getCategories().then(({ data }) => setCategories(data.categories)).catch(() => {});
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await productApi.getAll({ search, category, sort, limit: 24 });
      setProducts(data.products);
    } catch {
      setError('Mahsulotlarni yuklashda xatolik. Server ishlab turganini tekshiring.');
    } finally {
      setLoading(false);
    }
  }, [search, category, sort]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <h1>Har kungi ehtiyoj, bir joyda topiladigan sifat</h1>
          <p>Tanlangan mahsulotlar, aniq narxlar, tez yetkazib berish.</p>

          <form className="hero-search" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Mahsulot qidiring..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Qidirish</button>
          </form>
        </div>
      </section>

      <section className="container catalog">
        <div className="filters">
          <button className={`filter-chip ${category === '' ? 'active' : ''}`} onClick={() => setCategory('')}>
            Barchasi
          </button>
          {categories.map((c) => (
            <button key={c.id} className={`filter-chip ${category === c.slug ? 'active' : ''}`} onClick={() => setCategory(c.slug)}>
              {c.name}
            </button>
          ))}

          <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Yangi qo'shilgan</option>
            <option value="price_asc">Narx: arzondan qimmatga</option>
            <option value="price_desc">Narx: qimmatdan arzonga</option>
            <option value="name_asc">Nomi bo'yicha</option>
          </select>
        </div>

        {error && <p className="error-box">{error}</p>}

        {loading ? (
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p>Hech qanday mahsulot topilmadi.</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
