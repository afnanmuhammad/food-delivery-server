# 🍔 Food Delivery — Backend API

REST API built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.

---

## 📁 Project Structure

```
server/
├── server.js                  ← Express entry point
├── .env                       ← Environment variables (git-ignored)
├── .env.example               ← Template for env vars
└── src/
    ├── config/
    │   └── db.js              ← MongoDB connection
    ├── models/
    │   ├── User.js            ← User schema (bcrypt hashed passwords)
    │   ├── MenuItem.js        ← Food item schema
    │   └── Order.js           ← Order schema with embedded items
    ├── controllers/
    │   ├── authController.js  ← register / login / getMe
    │   ├── menuController.js  ← CRUD + search & category filter
    │   ├── orderController.js ← create / view / cancel / admin status
    │   └── userController.js  ← profile + admin user management
    ├── middleware/
    │   ├── authMiddleware.js  ← JWT protect & adminOnly guards
    │   └── errorMiddleware.js ← Global error + 404 handler
    ├── routes/
    │   ├── authRoutes.js      ← /api/auth/*
    │   ├── menuRoutes.js      ← /api/menu/*
    │   ├── orderRoutes.js     ← /api/orders/*
    │   └── userRoutes.js      ← /api/users/*
    └── utils/
        ├── generateToken.js   ← JWT sign helper
        └── seeder.js          ← DB seed / destroy script
```

---

## ⚙️ Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
# .env is already created with defaults, update as needed:
MONGO_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secret_key
PORT=5000
```

### 3. Seed the database
```bash
npm run seed              # Import sample menu items + admin user
npm run seed:destroy      # Wipe all data
```

### 4. Start the server
```bash
npm run dev       # Development (nodemon, hot-reload)
npm start         # Production
```

Server runs at → **http://localhost:5000**

---

## 🔌 API Endpoints

### Auth — `/api/auth`
| Method | Endpoint       | Access  | Description           |
|--------|----------------|---------|-----------------------|
| POST   | `/register`    | Public  | Create a new account  |
| POST   | `/login`       | Public  | Login & receive JWT   |
| GET    | `/me`          | Private | Get logged-in user    |

### Menu — `/api/menu`
| Method | Endpoint       | Access  | Description                              |
|--------|----------------|---------|------------------------------------------|
| GET    | `/`            | Public  | Get all items (filter: `?category=Burger&search=royale&featured=true`) |
| GET    | `/:id`         | Public  | Get single item                          |
| POST   | `/`            | Admin   | Create menu item                         |
| PUT    | `/:id`         | Admin   | Update menu item                         |
| DELETE | `/:id`         | Admin   | Delete menu item                         |

### Orders — `/api/orders`
| Method | Endpoint          | Access  | Description              |
|--------|-------------------|---------|--------------------------|
| POST   | `/`               | Private | Place a new order        |
| GET    | `/my-orders`      | Private | Get my order history     |
| GET    | `/:id`            | Private | Get single order         |
| PUT    | `/:id/cancel`     | Private | Cancel a pending order   |
| GET    | `/`               | Admin   | Get all orders           |
| PUT    | `/:id/status`     | Admin   | Update order status      |

### Users — `/api/users`
| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| GET    | `/profile`            | Private | Get my profile           |
| PUT    | `/profile`            | Private | Update my profile        |
| GET    | `/`                   | Admin   | Get all users            |
| DELETE | `/:id`                | Admin   | Delete a user            |
| PUT    | `/:id/toggle-active`  | Admin   | Enable / disable user    |

---

## 🔐 Authentication

All protected routes require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

### Default Admin Account (after seeding)
| Field    | Value               |
|----------|---------------------|
| Email    | admin@foodify.com   |
| Password | admin123            |

---

## 📦 Tech Stack

| Package      | Purpose                  |
|--------------|--------------------------|
| express      | Web framework            |
| mongoose     | MongoDB ODM              |
| bcryptjs     | Password hashing         |
| jsonwebtoken | JWT authentication       |
| dotenv       | Environment variables    |
| cors         | Cross-origin requests    |
| morgan       | HTTP request logger      |
| nodemon      | Dev auto-restart         |
