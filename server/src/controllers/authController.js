const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const makeToken = (u) =>
  jwt.sign({ id: u.id, role: u.role, email: u.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const clean = (u) => ({ id: u.id, fullName: u.full_name, email: u.email, role: u.role });

const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Ism, email va parol majburiy' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Parol kamida 6 belgidan iborat bo\'lishi kerak' });
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'Bu email bilan foydalanuvchi mavjud' });
    }

    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash) VALUES ($1,$2,$3) RETURNING *`,
      [fullName, email.toLowerCase(), hash]
    );
    const user = result.rows[0];
    res.status(201).json({ user: clean(user), token: makeToken(user) });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email va parol majburiy' });
    }

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: 'Email yoki parol noto\'g\'ri' });
    }

    res.json({ user: clean(user), token: makeToken(user) });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    res.json({ user: clean(result.rows[0]) });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };
