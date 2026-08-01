const pool = require('../config/db');

const checkout = async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { shippingAddress, shippingPhone } = req.body;
    if (!shippingAddress || !shippingPhone) {
      return res.status(400).json({ message: 'Manzil va telefon raqami majburiy' });
    }

    const cartRes = await client.query(
      `SELECT ci.quantity, p.id AS product_id, p.name, p.price, p.stock
       FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.user_id = $1`,
      [req.user.id]
    );
    if (cartRes.rows.length === 0) return res.status(400).json({ message: 'Savatcha bo\'sh' });

    for (const item of cartRes.rows) {
      if (item.stock < item.quantity) {
        return res.status(400).json({ message: `"${item.name}" dan omborda yetarli emas` });
      }
    }

    const total = cartRes.rows.reduce((sum, it) => sum + Number(it.price) * it.quantity, 0);

    await client.query('BEGIN');

    const orderRes = await client.query(
      `INSERT INTO orders (user_id, total_amount, shipping_address, shipping_phone) VALUES ($1,$2,$3,$4) RETURNING *`,
      [req.user.id, total, shippingAddress, shippingPhone]
    );
    const order = orderRes.rows[0];

    for (const item of cartRes.rows) {
      await client.query(
        `INSERT INTO order_items (order_id, product_name, price, quantity) VALUES ($1,$2,$3,$4)`,
        [order.id, item.name, item.price, item.quantity]
      );
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [item.quantity, item.product_id]);
    }

    await client.query('DELETE FROM cart_items WHERE user_id = $1', [req.user.id]);
    await client.query('COMMIT');

    res.status(201).json({ order });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const orders = await pool.query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
    const withItems = await Promise.all(
      orders.rows.map(async (o) => {
        const items = await pool.query('SELECT * FROM order_items WHERE order_id = $1', [o.id]);
        return { ...o, items: items.rows };
      })
    );
    res.json({ orders: withItems });
  } catch (err) {
    next(err);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT o.*, u.full_name, u.email FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC`
    );
    res.json({ orders: result.rows });
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const valid = ['pending', 'shipped', 'delivered', 'cancelled'];
    if (!valid.includes(status)) return res.status(400).json({ message: 'Noto\'g\'ri holat' });

    const result = await pool.query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [status, req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Buyurtma topilmadi' });
    res.json({ order: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

module.exports = { checkout, getMyOrders, getAllOrders, updateOrderStatus };
