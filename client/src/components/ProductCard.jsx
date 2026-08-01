import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const formatPrice = (v) => `${Number(v).toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const outOfStock = Number(product.stock) <= 0;

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product.id, 1);
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card-placeholder">Rasm yo'q</div>
        )}
        {outOfStock && <span className="badge product-card-out">Tugagan</span>}
      </div>

      <div className="product-card-body">
        {product.category_name && <span className="product-card-category">{product.category_name}</span>}
        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="product-card-add" onClick={handleAdd} disabled={outOfStock} aria-label="Savatchaga qo'shish">
            +
          </button>
        </div>
      </div>
    </Link>
  );
}
