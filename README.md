# TechNest – Full-Stack MERN E-Commerce Platform

TechNest is an electronics and device e-commerce platform for laptops and smartphones, featuring interactive product previews, spec-chip comparison, wishlist, shopping cart, and AI shopping assistance. This repository is being upgraded from a React/Vite frontend into a full-stack MERN (MongoDB, Express, React, Node.js) application.

Live Frontend Reference: https://trachmartshop.vercel.app/  
GitHub Repository: https://github.com/nihalmv-ops/trachmartshop

---

## Technology Stack

### Customer Frontend (`techmart-frontend/`)
- **React** `19.2.7` + **React DOM** `19.2.7`
- **Vite** `8.1.1` (`@vitejs/plugin-react`)
- **React Router DOM** `7.18.1`
- **Tailwind CSS** `3.4.19` + PostCSS + Autoprefixer
- **Lucide React** `1.27.0` (icons)
- **React Hot Toast** `2.6.0` (notifications)
- **Oxlint** `1.71.0` (linting)

### Admin Frontend (`admin-frontend/`)
- **React** `19` + **Vite** `6` (`@vitejs/plugin-react`)
- **React Router DOM** `7`
- **Axios** (API client with Bearer JWT interceptor)
- **Tailwind CSS** `3.4` (Warm Cream, Soft Ivory, Charcoal Black, Amber Orange, Golden Yellow theme)
- **Lucide React** + **React Hot Toast**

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
│   │   └── dbConnection.js       # Mongoose connection to ecommerce_db
│   ├── controllers/
│   │   └── authController.js     # User registration, login & getMe handlers
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT protect & adminOnly authorization
│   │   └── errorMiddleware.js    # 404 & centralized error handler
│   ├── models/
│   │   ├── User.js               # User schema & validation
│   │   ├── Product.js            # Product schema, indexes & validation
│   │   └── Order.js              # Order schema, references & validation
│   ├── routes/
│   │   ├── adminRoutes.js        # /api/admin routes (admin-only)
│   │   ├── authRoutes.js         # /api/auth routes
│   │   └── userRoutes.js         # /api/user routes (authenticated user)
│   ├── utils/
│   │   ├── generateToken.js      # JWT signing utility
│   │   ├── seedAdmin.js          # Secure dev-only admin setup script
│   │   └── testDatabase.js       # MongoDB connection & model validation script
│   ├── .env                      # Local environment variables (gitignored)
│   ├── .env.example              # Environment variable template
│   ├── .gitignore
│   ├── index.js                  # Express server entry point (connects DB first)
│   └── package.json
├── admin-frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosInstance.js  # Axios client with VITE_API_URL & JWT interceptor
│   │   ├── components/
│   │   │   ├── AdminLayout.jsx   # Responsive Charcoal/Cream admin shell & sidebar
│   │   │   └── AdminProtectedRoute.jsx # Enforces authenticated admin role
│   │   ├── context/
│   │   │   └── AdminAuthContext.jsx # Admin session & role verification
│   │   ├── pages/
│   │   │   ├── AdminLogin.jsx    # Administrator sign-in page
│   │   │   ├── Dashboard.jsx     # Operations overview connected to /api/admin/dashboard
│   │   │   └── SectionPlaceholder.jsx # Architecture placeholders for upcoming modules
│   │   ├── App.jsx               # Admin route definitions
│   │   ├── index.css             # Warm Cream/Amber global styles
│   │   └── main.jsx              # React root
│   ├── .env                      # VITE_API_URL (gitignored)
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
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

## MongoDB Installation & Setup

You can use either **MongoDB Atlas** (cloud) or a local **MongoDB Community Server**:

1. **MongoDB Atlas**:
   - Create a cluster at https://www.mongodb.com/atlas.
   - Create a database user and allow your IP address in Network Access.
   - Copy the `mongodb+srv://...` connection string.
2. **Local MongoDB Community Server**:
   - Install MongoDB Community Server and ensure the MongoDB service is running on `mongodb://127.0.0.1:27017`.
3. **MongoDB Compass**:
   - Download and open **MongoDB Compass**.
   - Paste the same `MONGO_URI` connection string (Atlas or `mongodb://127.0.0.1:27017`) and click **Connect**.
   - Inspect the **`ecommerce_db`** database and its collections (`users`, `products`, `orders`).
   - *Note*: MongoDB creates the `ecommerce_db` database and `users`, `products`, `orders` collections automatically when the first documents are inserted (Phase 3+). Empty collections do not appear until a document is saved.

---

## Environment Configuration

Create `backend/.env` based on `backend/.env.example` (never commit `.env` to Git):

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

Both `techmart-frontend/.env` and `admin-frontend/.env` use `VITE_API_URL=http://localhost:5000/api` (no backend secrets are exposed in frontend environment variables). `backend/config/dbConnection.js` explicitly binds the Mongoose connection to the **`ecommerce_db`** database.

---

## Database Structure & Models (`backend/models/`)

- **`User` (`backend/models/User.js`)**
  - Stores `name`, `email` (unique, trimmed, lowercase, email-validated), `password`, `phone`, `profileImage`, nested `address` (`street`, `city`, `state`, `pincode`, `country`), `role` (`"user"` | `"admin"`, default `"user"`), `isActive`, and `timestamps`.
- **`Product` (`backend/models/Product.js`)**
  - Stores `name`, `slug` (unique, sparse), `description`, `brand`, `category` (lowercase), `subCategory`, `price` (>= 0), `discountPrice` (>= 0), `stock` (>= 0, default `0`), `images` (`[String]`), `specifications` (`Object`), `rating` (`0..5`), `numReviews` (>= 0), `isFeatured`, `isActive`, `createdBy` (`ObjectId` ref `User`), and `timestamps`.
  - Indexed on `name`, `category`, `brand`, text search (`name`, `description`, `brand`), and compound filter (`category`, `brand`, `price`).
- **`Order` (`backend/models/Order.js`)**
  - Stores `user` (`ObjectId` ref `User`), `orderItems` (non-empty array with `product` ref `Product`, `name`, `image`, `price` >= 0, `quantity` >= 1), `shippingAddress` (`fullName`, `phone`, `street`, `city`, `state`, `pincode`, `country`), `paymentMethod`, `paymentStatus` (`Pending`, `Paid`, `Failed`, `Refunded`), `orderStatus` (`Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`), `itemsPrice`, `shippingPrice`, `taxPrice`, `totalPrice`, `deliveredAt`, and `timestamps`.
  - Indexed on `user` and `orderStatus`.

---

## Installation & Development Commands

### 1. Backend Setup & Run
```bash
cd backend
npm install
npm run test:db   # Verify MongoDB connection and User/Product/Order schema validation
npm run dev       # Start Express API (connects MongoDB before listening on port 5000)
```

Production start:
```bash
cd backend
npm start
```

Health-check endpoint:
- `GET http://localhost:5000/api/health`
```json
{
  "success": true,
  "message": "TechNest API is running"
}
```

### 2. Customer Frontend Setup & Run
```bash
cd techmart-frontend
npm install
npm run dev       # Starts Customer Vite dev server at http://localhost:5173
npm run lint      # Runs oxlint
npm run build     # Builds production bundle into dist/
```

### 3. Admin Frontend Setup & Run
```bash
cd admin-frontend
npm install
npm run dev       # Starts Admin Vite dev server at http://localhost:5174
npm run build     # Builds production bundle into dist/
```

---

## Authentication APIs (Phase 3)

### Authentication & Password Security
- **Password Hashing**: Passwords are never stored in plain text. During registration (`POST /api/auth/register`), `bcryptjs` generates a per-user cryptographic salt (`bcrypt.genSalt(10)`) and hashes the password (`bcrypt.hash`) before saving to MongoDB. During login (`POST /api/auth/login`), `bcrypt.compare` verifies the submitted password against the stored hash.
- **JWT Authentication**: On successful login, `backend/utils/generateToken.js` signs a JSON Web Token (`jsonwebtoken`) containing `{ id, role }` using `process.env.JWT_SECRET` with a `7d` expiration.
- **Response & Role Security**: Public registration always assigns `role: "user"` (admin self-registration is blocked), and responses never include password hashes, `JWT_SECRET`, or database credentials.

### 1. Register User
- **Endpoint**: `POST /api/auth/register`
- **Request Body**:
```json
{
  "name": "Alex Morgan",
  "email": "alex.morgan@example.com",
  "password": "StrongPassword123",
  "phone": "9876543210"
}
```
- **Success Response (`201 Created`)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "6751a...",
    "name": "Alex Morgan",
    "email": "alex.morgan@example.com",
    "phone": "9876543210",
    "role": "user",
    "profileImage": "",
    "isActive": true
  }
}
```

### 2. Login User
- **Endpoint**: `POST /api/auth/login`
- **Request Body**:
```json
{
  "email": "alex.morgan@example.com",
  "password": "StrongPassword123"
}
```
- **Success Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6751a...",
    "name": "Alex Morgan",
    "email": "alex.morgan@example.com",
    "phone": "9876543210",
    "role": "user",
    "profileImage": "",
    "isActive": true
  }
}
```

### Error Response Example (`400` / `401` / `403` / `409` / `500`)
```json
{
  "success": false,
  "message": "An account with this email already exists"
}
```

### HTTP Status Codes
| Status Code | Meaning |
| --- | --- |
| `200` | Successful login |
| `201` | Registration successful |
| `400` | Missing fields, invalid email format, or weak password (< 8 characters) |
| `401` | Invalid credentials, missing token, invalid/expired token, or deleted user |
| `403` | Authenticated but unauthorized (e.g., non-admin accessing admin route) or inactive account |
| `409` | Duplicate email address |
| `500` | Internal server error or missing JWT configuration |

---

## JWT Authentication & Role-Based Authorization (Phase 4)

### Bearer Token Format
Protected routes require the JWT to be sent in the HTTP `Authorization` header (never in URL query parameters):

```http
Authorization: Bearer <YOUR_JWT_TOKEN>
```

### Authorization Middleware (`backend/middleware/authMiddleware.js`)
- **`protect`**:
  - Extracts the Bearer token from `req.headers.authorization` and verifies it using `jsonwebtoken` and `process.env.JWT_SECRET`.
  - Rejects missing, malformed, invalid-signature, or expired tokens with `401 Unauthorized`.
  - Queries the user in MongoDB (`User.findById(decoded.id).select("-password")`) so `req.user` and `req.user.role` always reflect the authoritative database record (never trusting roles sent in the request body).
  - Rejects deleted users (`401 Unauthorized`) and inactive accounts (`403 Forbidden`).
- **`adminOnly`**:
  - Runs after `protect` and allows access only when `req.user.role === "admin"`, returning `403 Forbidden` for standard `"user"` accounts.

### Roles (`user` vs `admin`)
- **`user`** (default): Standard customer role assigned to all accounts created via `POST /api/auth/register`. Can access personal endpoints (`/api/auth/me`, `/api/user/profile`) but cannot access `/api/admin/*`.
- **`admin`**: Elevated role that can access admin endpoints (`/api/admin/dashboard`) in addition to authenticated user endpoints. Cannot be assigned through public registration.

### Protected API Endpoints

#### 1. Current Authenticated User
- **Endpoint**: `GET /api/auth/me`
- **Access**: Private (`protect`)
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "user": {
    "_id": "6751a...",
    "id": "6751a...",
    "name": "Customer Name",
    "email": "customer@example.com",
    "phone": "9876543210",
    "role": "user",
    "profileImage": "",
    "isActive": true
  }
}
```

#### 2. Authenticated User Profile
- **Endpoint**: `GET /api/user/profile`
- **Access**: Private (`protect`) — returns only `req.user`'s own profile (never accepts another user ID for authorization).

#### 3. Admin Dashboard (Authorization Test Endpoint)
- **Endpoint**: `GET /api/admin/dashboard`
- **Access**: Private / Admin (`protect`, `adminOnly`) — returns `200 OK` for `admin`, `403 Forbidden` for `user`, and `401 Unauthorized` when unauthenticated.

### Secure Admin Account Setup (Development-Only)
Admin creation is intentionally disabled on public endpoints and blocked when `NODE_ENV=production`. To create the initial admin account locally:

```bash
cd backend
# Option A: Interactive prompt (recommended — avoids leaving passwords in shell history)
npm run seed:admin

# Option B: Supply via temporary environment variables
ADMIN_NAME="TechNest Admin" ADMIN_EMAIL="admin@technest.example" ADMIN_PASSWORD="StrongAdminPassword123" npm run seed:admin
```

- Passwords are hashed with `bcryptjs` before saving (`role: "admin"`).
- Duplicate admin creation is blocked automatically if an admin or matching email already exists.
- Never commit admin credentials to `.env.example` or Git.

### Postman Testing Instructions (Phase 4)
1. **Login as normal user**: `POST http://localhost:5000/api/auth/login` → copy `token`.
2. **Test `/api/auth/me`**: `GET http://localhost:5000/api/auth/me` with `Authorization: Bearer <USER_TOKEN>` → `200 OK`.
3. **Test `/api/user/profile`**: `GET http://localhost:5000/api/user/profile` with `Authorization: Bearer <USER_TOKEN>` → `200 OK`.
4. **Test admin route as normal user**: `GET http://localhost:5000/api/admin/dashboard` with `Authorization: Bearer <USER_TOKEN>` → `403 Forbidden`.
5. **Login as admin & test dashboard**: Run `npm run seed:admin`, `POST /api/auth/login` as admin, then `GET /api/admin/dashboard` with `Authorization: Bearer <ADMIN_TOKEN>` → `200 OK`.
6. **Missing / Invalid / Expired JWT**: Call `GET /api/auth/me` with no header, a tampered token, or an expired token → `401 Unauthorized`.
7. **Inactive or deleted account**: Set `isActive: false` or delete the user in MongoDB Compass and call `GET /api/auth/me` → access denied (`403` inactive / `401` deleted).


