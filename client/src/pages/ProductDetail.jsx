import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productApi } from '../api/services';
import { useCart } from '../context/CartContext';
import Spinner from '../components/Spinner';
import './ProductDetail.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    productApi
      .getById(id)
      .then(({ data }) => setProduct(data.product))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner full />;
  if (notFound || !product) {
    return (
      <div className="container empty-state">
        <p>Mahsulot topilmadi.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const outOfStock = Number(product.stock) <= 0;

  return (
    <div className="container product-detail">
      <div className="product-detail-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} />
        ) : (
          <div className="product-detail-placeholder">Rasm yo'q</div>
        )}
      </div>

      <div className="product-detail-info">
        {product.category_name && <span className="badge">{product.category_name}</span>}
        <h1>{product.name}</h1>
        <p className="price product-detail-price">{formatPrice(product.price)}</p>
        <p className="product-detail-desc">{product.description || 'Tavsif kiritilmagan.'}</p>

        <p className="product-detail-stock">
          {outOfStock ? 'Omborda mavjud emas' : `Omborda: ${product.stock} dona`}
        </p>

        {!outOfStock && (
          <div className="product-detail-actions">
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
            </div>
            <button className="btn btn-primary" onClick={() => addItem(product.id, qty)}>
              Savatchaga qo'shish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
