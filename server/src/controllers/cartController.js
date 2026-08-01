const pool = require('../config/db');

const getCart = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT ci.id AS cart_item_id, ci.quantity, p.id AS product_id, p.name, p.price, p.image_url, p.stock
       FROM cart_items ci JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = $1 ORDER BY ci.id DESC`,
      [req.user.id]
    );
    const items = result.rows;
    const total = items.reduce((sum, it) => sum + Number(it.price) * it.quantity, 0);
    res.json({ items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) });
  } catch (err) {
    next(err);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ message: 'Mahsulot ID majburiy' });

    const product = await pool.query('SELECT stock FROM products WHERE id = $1', [productId]);
    if (product.rows.length === 0) return res.status(404).json({ message: 'Mahsulot topilmadi' });
    if (product.rows[0].stock < quantity) return res.status(400).json({ message: 'Omborda yetarli emas' });

    const result = await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity) VALUES ($1,$2,$3)
       ON CONFLICT (user_id, product_id) DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
       RETURNING *`,
      [req.user.id, productId, quantity]
    );
    res.status(201).json({ cartItem: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) return res.status(400).json({ message: 'Miqdor kamida 1 bo\'lsin' });

    const result = await pool.query(
      'UPDATE cart_items SET quantity=$1 WHERE id=$2 AND user_id=$3 RETURNING *',
      [quantity, req.params.cartItemId, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Topilmadi' });
    res.json({ cartItem: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const removeFromCart = async (req, res, next) => {
  try {
    const result = await pool.query(
      'DELETE FROM cart_items WHERE id=$1 AND user_id=$2 RETURNING id',
      [req.params.cartItemId, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Topilmadi' });
    res.json({ message: 'O\'chirildi' });
  } catch (err) {
    next(err);
  }
};

const clearCart = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM cart_items WHERE user_id = $1', [req.user.id]);
    res.json({ message: 'Tozalandi' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
