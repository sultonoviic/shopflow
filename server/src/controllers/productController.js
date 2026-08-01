const pool = require('../config/db');

const getProducts = async (req, res, next) => {
  try {
    const { search = '', category = '', sort = 'newest', page = 1, limit = 12 } = req.query;
    const conditions = [];
    const values = [];
    let i = 1;

    if (search.trim()) {
      conditions.push(`p.name ILIKE $${i++}`);
      values.push(`%${search.trim()}%`);
    }
    if (category) {
      conditions.push(`c.slug = $${i++}`);
      values.push(category);
    }

    const sortMap = {
      newest: 'p.created_at DESC',
      price_asc: 'p.price ASC',
      price_desc: 'p.price DESC',
      name_asc: 'p.name ASC',
    };
    const orderBy = sortMap[sort] || sortMap.newest;
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (Math.max(1, parseInt(page)) - 1) * parseInt(limit);

    const countRes = await pool.query(
      `SELECT COUNT(*) FROM products p LEFT JOIN categories c ON p.category_id = c.id ${where}`,
      values
    );
    const total = parseInt(countRes.rows[0].count);

    const dataRes = await pool.query(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p LEFT JOIN categories c ON p.category_id = c.id
       ${where} ORDER BY ${orderBy} LIMIT $${i++} OFFSET $${i++}`,
      [...values, limit, offset]
    );

    res.json({
      products: dataRes.rows,
      pagination: { total, page: parseInt(page), totalPages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name AS category_name FROM products p
       LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Mahsulot topilmadi' });
    res.json({ product: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name ASC');
    res.json({ categories: result.rows });
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock, categoryId } = req.body;
    if (!name || !price) return res.status(400).json({ message: 'Nom va narx majburiy' });

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, image_url, category_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, description || null, price, stock || 0, imageUrl, categoryId || null]
    );
    res.status(201).json({ product: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    if (existing.rows.length === 0) return res.status(404).json({ message: 'Mahsulot topilmadi' });

    const cur = existing.rows[0];
    const { name, description, price, stock, categoryId } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : cur.image_url;

    const result = await pool.query(
      `UPDATE products SET name=$1, description=$2, price=$3, stock=$4, category_id=$5, image_url=$6 WHERE id=$7 RETURNING *`,
      [name ?? cur.name, description ?? cur.description, price ?? cur.price, stock ?? cur.stock, categoryId ?? cur.category_id, imageUrl, id]
    );
    res.json({ product: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Mahsulot topilmadi' });
    res.json({ message: 'O\'chirildi' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProductById, getCategories, createProduct, updateProduct, deleteProduct };
