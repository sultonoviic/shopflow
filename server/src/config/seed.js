const bcrypt = require('bcryptjs');
const pool = require('./db');
require('dotenv').config();

const slugify = (t) => t.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');

const run = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // --- Admin ---
    const email = process.env.ADMIN_EMAIL || 'admin@shopflow.uz';
    const password = process.env.ADMIN_PASSWORD || 'Admin123!';
    const hash = await bcrypt.hash(password, 10);

    const existingAdmin = await client.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingAdmin.rows.length === 0) {
      await client.query(
        `INSERT INTO users (full_name, email, password_hash, role) VALUES ($1, $2, $3, 'admin')`,
        ['Admin', email, hash]
      );
      console.log(`✅ Admin yaratildi: ${email} / ${password}`);
    } else {
      console.log('ℹ️ Admin allaqachon mavjud');
    }

    // --- Kategoriyalar ---
    const categories = ['Elektronika', 'Kiyim-kechak', 'Uy jihozlari', 'Sport'];
    const catIds = {};
    for (const name of categories) {
      const slug = slugify(name);
      const found = await client.query('SELECT id FROM categories WHERE slug = $1', [slug]);
      if (found.rows.length > 0) {
        catIds[name] = found.rows[0].id;
      } else {
        const res = await client.query('INSERT INTO categories (name, slug) VALUES ($1, $2) RETURNING id', [name, slug]);
        catIds[name] = res.rows[0].id;
      }
    }
    console.log('✅ Kategoriyalar tayyor');

    // --- Mahsulotlar ---
    const products = [
      { name: 'Simsiz quloqchin', description: 'Sifatli ovoz, 20 soat batareya.', price: 450000, stock: 25, category: 'Elektronika', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
      { name: 'Aqlli soat', description: 'Yurak urishi va sport rejimlari.', price: 890000, stock: 15, category: 'Elektronika', image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
      { name: 'Denim kurtka', description: '100% paxta, barcha fasllarga mos.', price: 320000, stock: 40, category: 'Kiyim-kechak', image_url: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600' },
      { name: 'Sport krossovka', description: 'Yengil va qulay kundalik krossovka.', price: 560000, stock: 30, category: 'Sport', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
      { name: 'Choynak to\'plami', description: '6 kishilik keramik to\'plam.', price: 275000, stock: 18, category: 'Uy jihozlari', image_url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600' },
      { name: 'Yoga gilamchasi', description: 'Sirpanmaydigan, 6mm qalinlik.', price: 180000, stock: 50, category: 'Sport', image_url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600' },
    ];

    for (const p of products) {
      const found = await client.query('SELECT id FROM products WHERE name = $1', [p.name]);
      if (found.rows.length === 0) {
        await client.query(
          `INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES ($1,$2,$3,$4,$5,$6)`,
          [p.name, p.description, p.price, p.stock, p.image_url, catIds[p.category]]
        );
      }
    }
    console.log(`✅ ${products.length} ta mahsulot yuklandi`);

    await client.query('COMMIT');
    console.log('🎉 Seed yakunlandi');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('❌ Xato:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
};

run();
