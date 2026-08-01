const errorHandler = (err, req, res, next) => {
  console.error('🔥 Xato:', err.message);

  if (err.code === '23505') {
    return res.status(409).json({ message: 'Bu ma\'lumot allaqachon mavjud' });
  }
  if (err.code === '23503') {
    return res.status(400).json({ message: 'Bog\'liq ma\'lumot topilmadi' });
  }

  res.status(err.statusCode || 500).json({ message: err.message || 'Server xatosi' });
};

const notFound = (req, res) => {
  res.status(404).json({ message: `Yo'l topilmadi: ${req.originalUrl}` });
};

module.exports = { errorHandler, notFound };
