const express = require('express');
const router = express.Router();
const { stripeWebhook } = require('../controllers/orderController');

// Stripe imzoni tekshirish uchun JSON emas, xom (raw) body kerak.
// Shuning uchun bu route asosiy express.json() dan OLDIN, server.js da ulanadi.
router.post('/', express.raw({ type: 'application/json' }), stripeWebhook);

module.exports = router;
