# Vibe Commerce - Backend Setup Guide

A robust, production-ready e-commerce cart API built with Node.js, Express, MongoDB, and TypeScript.

## 🚀 Tech Stack

-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **Language:** TypeScript
-   **Database:** MongoDB (with Mongoose)
-   **State:** `httpOnly` Cookie-based Cart Persistence
-   **Validation:** `express-validator`
-   **Seeding:** `axios` (pulls from Fake Store API)

## 📋 Prerequisites

-   Node.js 18+ and npm
-   MongoDB Connection String (a free one from [MongoDB Atlas](https://www.mongodb.com/atlas/database) is recommended)

## 🛠️ Installation & Setup

### 1\. Clone and Install Dependencies

```bash
# Install dependencies
npm install
```

### 2\. Configure Environment

Create a `.env` file in the root directory (`backend/`) and add the following variables:

```bash
# Port to run the server on
PORT=8000

# Your MongoDB connection string
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ecom-cart

# The URL of your frontend application for CORS
CLIENT_URL=http://localhost:3000
```

**Note:** Update `MONGODB_URI` with your own string and `CLIENT_URL` to match your frontend's URL (Vite's default is often `http://localhost:5173`).

### 3\. Start Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:8000`

## 📁 Project Structure

```
src/
├── controllers/          # Business logic for routes
│   ├── product.controller.ts
│   └── cart.controller.ts
├── middleware/           # Express middleware
│   ├── cart.middleware.ts    # Attaches existing cart to req
│   ├── errorHandler.middleware.ts # Global error handler
│   └── validation.middleware.ts # express-validator rules
├── models/               # Mongoose schemas
│   ├── product.model.ts
│   └── cart.model.ts
├── routes/               # API route definitions
│   ├── product.routes.ts
│   └── cart.routes.ts
├── types/                # Custom TypeScript type definitions
│   └── express.d.ts
├── utils/                # Helper utilities
│   ├── ApiError.ts       # Custom error class
│   ├── ApiResponse.ts    # Custom success response class
│   ├── asyncHandler.ts   # Wrapper for async controllers
│   └── seedProducts.ts   # Fetches and seeds products
└── index.ts              # Main server entry point
```

## ✨ Features

### Product API

-   ✅ **Product Seeding:** Automatically pulls \~20 products from the Fake Store API on first launch.
-   ✅ **Pagination:** `GET /api/products` is paginated with `page` and `limit` (default 20).

### Shopping Cart

-   ✅ **Persistent Cart:** Uses `httpOnly` cookies (`cartId`) to securely link users to their cart.
-   ✅ **No Empty Carts:** Carts are only created when an item is first added, preventing empty cart spam.
-   ✅ **Auto-Deletion:** Carts are automatically deleted from the database if they become empty (e.g., last item removed).
-   ✅ **Full CRUD:** Add to cart, remove from cart, and get cart details.

### Checkout Process

-   ✅ **Mock Checkout:** `POST /api/cart/checkout` generates a mock receipt with items and total.
-   ✅ **Atomic Cleanup:** On successful checkout, the cart is deleted from the DB and the `cartId` cookie is cleared.

### Error Handling & Validation

-   ✅ **Global Error Handler:** A single middleware formats all server errors into a consistent JSON response.
-   ✅ **Input Validation:** Uses `express-validator` to sanitize and validate all request bodies and params.
-   ✅ **Async Wrapper:** `asyncHandler` utility prevents unhandled promise rejections.

## 🔌 API Endpoints

This server provides the following endpoints, all prefixed with `/api`.

-   `GET /api/health` - Checks server status.
-   `GET /api/products` - Gets paginated products.
    -   Query Params: `?page=1&limit=20`
-   `GET /api/cart` - Gets the current user's cart.
    -   Returns `data: null` if no cart exists.
-   `POST /api/cart` - Adds an item to the cart. Creates cart if one doesn't exist.
    -   Body: `{ "productId": "...", "quantity": 1 }`
-   `DELETE /api/cart/:id` - Removes an item (using Product ID) from the cart.
    -   Returns `data: null` if cart becomes empty and is deleted.
-   `POST /api/cart/checkout` - Checks out, clears cart, and returns a receipt.

## 🧪 Development Scripts

```bash
# Start development server with hot-reload
npm run dev

# Build for production
npm run build

# Start production build
npm start
```

_(Note: `build` and `start` scripts require adding `"build": "tsc"` and `"start": "node dist/index.js"` to your `package.json`)_

## 📦 Key Dependencies

-   `express` - Web framework
-   `mongoose` - MongoDB ODM
-   `typescript` - Language
-   `ts-node-dev` - Dev server
-   `dotenv` - Environment variables
-   `cookie-parser` - Cookie management
-   `express-validator` - Input validation
-   `cors` - Cross-Origin Resource Sharing

## 🔒 Security Features

-   ✅ **httpOnly Cookies:** `cartId` cookie is not accessible via client-side JavaScript, preventing XSS.
-   ✅ **Input Validation:** All user input is validated to prevent invalid data.
-   ✅ **CORS:** `CLIENT_URL` env var restricts API access to your frontend.
-   ✅ **Type Safety:** TypeScript helps prevent common runtime errors.
-   ✅ **MongoID Validation:** All URL params and body IDs are checked to be valid Mongo IDs.

## 🚀 Production Build

```bash
# 1. Build the TypeScript code
npm run build

# 2. Run the compiled JavaScript
npm start

# The output will be in the `dist/` directory
# The server will now run in production mode
```

## 📝 Notes

-   No authentication is implemented as per requirements.
-   Cart persists anonymously using backend-managed cookies.
-   Cart is stateful and managed entirely by the backend.

## 🐛 Troubleshooting

### CORS Issues

-   **Error:** "Cross-Origin Request Blocked"
-   **Fix:** Ensure your `CLIENT_URL` in the `.env` file **exactly** matches the URL of your frontend (e.g., `http://localhost:5173`).

### MongoDB Connection Failed

-   **Error:** "Failed to connect to MongoDB" or "MongoParseError"
-   **Fix:**
    1.  Verify your `MONGODB_URI` in `.env` is correct.
    2.  Check that your IP address is whitelisted in MongoDB Atlas.

### `Error: MONGODB_URI is not defined`

-   **Error:** "MONGODB_URI is not defined in .env file"
-   **Fix:** Make sure your `.env` file is in the root `backend/` directory and is spelled correctly.
