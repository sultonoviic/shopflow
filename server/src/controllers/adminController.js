const pool = require('../config/db');

const getDashboardStats = async (req, res, next) => {
  try {
    const [products, customers, orders, revenue] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM products'),
      pool.query("SELECT COUNT(*) FROM users WHERE role = 'customer'"),
      pool.query('SELECT COUNT(*) FROM orders'),
      pool.query("SELECT COALESCE(SUM(total_amount),0) AS total FROM orders WHERE status != 'cancelled'"),
    ]);

    res.json({
      totalProducts: parseInt(products.rows[0].count),
      totalCustomers: parseInt(customers.rows[0].count),
      totalOrders: parseInt(orders.rows[0].count),
      totalRevenue: parseFloat(revenue.rows[0].total),
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDashboardStats };
