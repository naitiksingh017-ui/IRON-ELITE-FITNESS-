# IRON ELITE FITNESS — Complete Fitness E-Commerce & Gym Management Platform (MERN Stack)

**Tagline:** *BUILD YOUR BODY. MASTER YOUR MIND.*

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web platform uniting commercial gym equipment e-commerce, sports nutrition marketplace, digital gym memberships with scannable QR cards, personal training & booking management, workout library, educational nutrition guidance, customer dashboards, and executive admin analytics.

> **Demo Notice:** All catalog products, supplement nutrition panels, gym addresses, and prices in INR are realistic demonstration datasets. Payment integration runs in **Razorpay Test Mode** (and includes an automatic backend HMAC-SHA256 verified test-mode simulator when live Razorpay keys are not set).

---

## 1. Technology Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router v6, Axios, Recharts, Lucide Icons, `qrcode.react`
- **Backend:** Node.js, Express.js, REST APIs, Helmet, CORS, Express Rate Limit, Morgan
- **Database:** MongoDB, Mongoose (16 collections with indexes, validations, references, timestamps)
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcryptjs` password hashing, Role-Based Access Control (`member`, `trainer`, `admin`), HMAC-SHA256 payment verification
- **Integrations:** Razorpay (Test Mode), Cloudinary (image upload helper), Google Maps Embed, WhatsApp Click-to-Chat

---

## 2. Project Structure

```text
iron-elite-fitness/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── assets/            # Branding logo & gym contact constants
│       ├── components/        # Navbar, Footer, ProductCard, SupplementCard, RazorpayDemoModal, etc.
│       ├── context/           # AuthContext, CartContext, ToastContext
│       ├── hooks/             # useRazorpayCheckout
│       ├── layouts/           # MainLayout
│       ├── pages/             # All Store, Membership, Coaching, Library, Auth & Dashboard pages
│       ├── services/          # Axios client + INR/Date formatters
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── config/                # db.js, cloudinary.js, razorpay.js
│   ├── controllers/           # Route business logic
│   ├── middleware/            # JWT protect, authorizeRoles, errorHandler, validators
│   ├── models/                # 16 Mongoose schemas
│   ├── routes/                # Express REST routers
│   ├── services/              # paymentService.js, membershipService.js
│   ├── utils/                 # seedData.js, generateCode.js
│   ├── package.json
│   └── server.js
├── .env.example
├── .gitignore
└── README.md
```

---

## 3. Prerequisites & Installation

1. **Node.js** v18+ (tested on Node v26)
2. **MongoDB** (Local Community Server OR MongoDB Atlas URI — or set `USE_IN_MEMORY_DB=true` for zero-setup local dev)

### Install Dependencies

```bash
# 1. Install Backend Dependencies
cd backend
npm install

# 2. Install Frontend Dependencies
cd ../frontend
npm install
```

*(Windows PowerShell note: if `npm` script execution is restricted by ExecutionPolicy, use `npm.cmd install`.)*

---

## 4. Environment Setup

Copy `.env.example` to `.env` in the root folder (`iron-elite-fitness/.env`):

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://127.0.0.1:27017/iron_elite_fitness
USE_IN_MEMORY_DB=false

JWT_SECRET=replace_with_a_strong_64_char_random_secret_key
JWT_EXPIRES_IN=7d

RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Optional `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=919876543210
```

---

## 5. Running Locally

### Option A: With Local MongoDB or MongoDB Atlas
1. Ensure MongoDB is running or `MONGO_URI` points to your Atlas cluster.
2. Seed the demo database (optional — `server.js` also auto-seeds if the database is empty):
   ```bash
   cd backend
   npm run seed
   ```
3. Start the Backend API:
   ```bash
   cd backend
   npm run dev
   ```
4. Start the Frontend Vite Server (in a second terminal):
   ```bash
   cd frontend
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

### Option B: Zero-Setup In-Memory MongoDB (Dev/Demo Only)
If you do not have MongoDB installed locally, set `USE_IN_MEMORY_DB=true` in `.env` and start the backend (`npm run dev`). The backend automatically boots an isolated in-memory MongoDB instance and seeds all 16 collections.

---

## 6. Demo Accounts & Promo Codes

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@ironelite.in` | `Admin@123` |
| **Member** | `arjun@ironelite.in` | `Member@123` |
| **Member 2** | `priya@ironelite.in` | `Member@123` |

**Shopping Cart Promo Codes:**
- `IRON10` — 10% off (min order ₹1,500, max discount ₹1,500)
- `ELITE500` — Flat ₹500 off (min order ₹4,999)
- `WELCOME15` — 15% off (min order ₹2,000, max discount ₹2,000)

---

## 7. API Endpoints Summary

- `GET /api/health` — API & database mode status
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile`, `POST /api/auth/progress`
- `GET /api/products`, `GET /api/products/:id`, `POST/PUT/DELETE /api/products` (Admin)
- `GET /api/supplements`, `GET /api/supplements/:id`, `POST/PUT/DELETE /api/supplements` (Admin)
- `GET /api/memberships/plans`, `POST /api/memberships/checkout`, `POST /api/memberships/verify`, `GET /api/memberships/my`
- `GET /api/training/trainers`, `GET /api/training/programs`, `POST /api/training/bookings/checkout`, `POST /api/training/bookings/verify`, `PUT /api/training/bookings/:id/reschedule`, `PUT /api/training/bookings/:id/cancel`
- `GET /api/workouts`, `POST /api/auth/saved-workouts`
- `GET /api/shop/cart`, `POST /api/shop/cart/add`, `POST /api/shop/cart/coupon`, `POST /api/shop/orders/checkout`, `POST /api/shop/orders/verify`, `GET /api/shop/orders/my`
- `GET /api/admin/analytics`, `GET /api/admin/users`, `GET /api/community/contact`

---

## 8. Troubleshooting

- **`vite` or `esbuild` error on npm v12+:** Run `npm install-scripts approve esbuild` inside `frontend/` (or `node node_modules/esbuild/install.js`).
- **PowerShell `npm.ps1` execution policy error:** Run `npm.cmd` instead of `npm` (e.g., `npm.cmd run dev`).
- **CORS error:** Ensure `CLIENT_URL` in `.env` matches your Vite frontend URL (`http://localhost:5173`).

---

## 9. Deployment Guide

1. **Database:** Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and copy the connection string into `MONGO_URI`.
2. **Backend (Render / Railway / EC2):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set environment variables (`NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `CLOUDINARY_*`).
3. **Frontend (Vercel / Netlify):**
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set `VITE_API_URL=https://your-backend-domain.com/api`
