# TechNest – Full-Stack MERN E-Commerce Platform

TechNest is an electronics and device e-commerce platform for laptops and smartphones, featuring interactive product previews, spec-chip comparison, wishlist, shopping cart, and AI shopping assistance. This repository is being upgraded from a React/Vite frontend into a full-stack MERN (MongoDB, Express, React, Node.js) application.

Live Frontend Reference: https://trachmartshop.vercel.app/
GitHub Repository: https://github.com/nihalmv-ops/trachmartshop

---

## Technology Stack

### Frontend (`techmart-frontend/`)
- **React** `19.2.7` + **React DOM** `19.2.7`
- **Vite** `8.1.1` (`@vitejs/plugin-react`)
- **React Router DOM** `7.18.1`
- **Tailwind CSS** `3.4.19` + PostCSS + Autoprefixer
- **Lucide React** `1.27.0` (icons)
- **React Hot Toast** `2.6.0` (notifications)
- **Oxlint** `1.71.0` (linting)

### Backend (`backend/`)
- **Node.js** + **Express** `5.3.0`
- **MongoDB** via **Mongoose** `9.13.2`
- **dotenv** `18.0.10` (environment configuration)
- **cors** `2.8.6` (cross-origin resource sharing)
- **bcryptjs** `3.0.3` (password hashing)
- **jsonwebtoken** `9.0.3` (JWT authentication)
- **nodemon** `3.1.14` (development auto-reload)

---

## Folder Architecture

```text
technest-frontend/
├── backend/
│   ├── config/
│   │   └── dbConnection.js       # Mongoose connection setup
│   ├── controllers/              # Route controllers (Phase 2+)
│   ├── middleware/
│   │   └── errorMiddleware.js    # 404 & centralized error handler
│   ├── models/                   # Mongoose schemas (Phase 2+)
│   ├── routes/                   # Express API routes (Phase 2+)
│   ├── utils/                    # Helper utilities (Phase 2+)
│   ├── .env                      # Local environment variables (gitignored)
│   ├── .env.example              # Environment variable template
│   ├── .gitignore
│   ├── index.js                  # Express server entry point
│   └── package.json
├── techmart-frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/               # Demo videos
│   │   ├── components/           # Navbar, Hero, ProductCard, AIAssistant, etc.
│   │   ├── context/              # AuthContext, CartContext, WishlistContext, CompareContext
│   │   ├── data/                 # Static JSON catalogs (products, categories, brands, etc.)
│   │   ├── pages/                # Home, Shop, ProductDetail, Cart, Wishlist, Compare, etc.
│   │   ├── utils/                # Price & discount formatting
│   │   ├── App.jsx               # Route definitions
│   │   ├── index.css             # Global styles & Tailwind layers
│   │   └── main.jsx              # React root & providers
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

### 2. Frontend Setup

```bash
cd techmart-frontend
npm install
```

---

## Development Commands

### Start Backend Server (Development)
```bash
cd backend
npm run dev
```
Or in production mode:
```bash
cd backend
npm start
```

Verify backend health endpoint:
- `GET http://localhost:5000/api/health`
```json
{
  "success": true,
  "message": "TechNest API is running"
}
```

### Start Frontend Dev Server
```bash
cd techmart-frontend
npm run dev
```
Frontend runs by default on `http://localhost:5173`.

### Frontend Lint & Build
```bash
cd techmart-frontend
npm run lint
npm run build
```
