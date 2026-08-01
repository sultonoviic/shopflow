# ShopFlow

ShopFlow — React, Node.js, Express.js va PostgreSQL texnologiyalari asosida yaratilgan elektron tijorat (E-commerce) platformasi.

Loyiha foydalanuvchilarga mahsulotlarni ko'rish, savatchaga qo'shish va buyurtma berish imkonini beradi. Administrator esa mahsulotlar, kategoriyalar va buyurtmalarni boshqarishi mumkin.

**Eslatma:** Ushbu loyihada Stripe yoki boshqa onlayn to'lov tizimi mavjud emas. Checkout jarayonida buyurtma to'g'ridan-to'g'ri ma'lumotlar bazasiga saqlanadi.

---

# Loyihani ishga tushirish

## 1. Ma'lumotlar bazasini yaratish

PostgreSQL terminalini oching:

```bash
psql -U postgres
```

Ma'lumotlar bazasini yarating:

```sql
CREATE DATABASE shopflow;
```

Terminaldan chiqing:

```sql
\q
```

---

## 2. Backendni ishga tushirish

Server papkasiga o'ting:

```bash
cd server
```

Kerakli paketlarni o'rnating:

```bash
npm install
```

`.env` faylida PostgreSQL sozlamalarini kiriting:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=shopflow
JWT_SECRET=YOUR_SECRET_KEY
PORT=5000
```

Migratsiyalarni ishga tushiring:

```bash
npm run migrate
```

Namunaviy ma'lumotlarni yuklang:

```bash
npm run seed
```

Serverni ishga tushiring:

```bash
npm run dev
```

Backend manzili:

```
http://localhost:5000
```

---

## 3. Frontendni ishga tushirish

Yangi terminal oching.

Client papkasiga o'ting:

```bash
cd client
```

Kerakli paketlarni o'rnating:

```bash
npm install
```

Frontendni ishga tushiring:

```bash
npm run dev
```

Frontend manzili:

```
http://localhost:3000
```

---

# Administrator hisobi

Email:

```
admin@shopflow.uz
```

Parol:

```
Admin123!
```

---

# GitHub'ga yuklash

Repository yaratish:

```bash
git init
```

Fayllarni qo'shish:

```bash
git add .
```

Commit yaratish:

```bash
git commit -m "ShopFlow"
```

Asosiy branchni yaratish:

```bash
git branch -M main
```

GitHub repository bilan ulash:

```bash
git remote add origin https://github.com/FOYDALANUVCHI/REPOSITORY.git
```

Loyihani GitHub'ga yuklash:

```bash
git push -u origin main
```

---

# Muhim ma'lumotlar

- PostgreSQL serveri ishga tushirilgan bo'lishi kerak.
- Avval `npm run migrate`, undan keyin `npm run seed` buyrug'ini bajarish tavsiya etiladi.
- Checkout jarayonida onlayn to'lov amalga oshirilmaydi. Buyurtma to'g'ridan-to'g'ri ma'lumotlar bazasiga saqlanadi.
- `.gitignore` fayli quyidagi papka va fayllarni avtomatik ravishda GitHub'ga yuklanishdan chiqarib tashlaydi:
  - `node_modules`
  - `.env`
  - `dist`

---

# Foydalanilgan texnologiyalar

## Frontend

- React
- React Router
- Axios
- CSS

## Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt

## Ma'lumotlar bazasi

- PostgreSQL

---

# Muallif

**Sardorbek Istamov**

