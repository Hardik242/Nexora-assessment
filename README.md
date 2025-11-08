# Vibe Commerce - Full Stack E-Commerce Cart

This is a full-stack mock e-commerce shopping cart application built for the Vibe Commerce screening assignment.

It features a complete, decoupled frontend and backend:

-   **Frontend:** A modern, responsive React + Vite application.
-   **Backend:** A robust Node.js + Express API with MongoDB.

## 🎥 Demo

[Link to your 1-2 minute Loom/YouTube demo video]

## 💻 Tech Stack

| Frontend (`/frontend`)    | Backend (`/backend`)      |
| :------------------------ | :------------------------ |
| ✅ React 18 (with Vite)   | ✅ Node.js                |
| ✅ TypeScript             | ✅ Express.js             |
| ✅ Tailwind CSS           | ✅ TypeScript             |
| ✅ shadcn/ui              | ✅ MongoDB (Mongoose)     |
| ✅ React Query (TanStack) | ✅ `httpOnly` Cookie Auth |
| ✅ React Router           | ✅ `express-validator`    |

## ✨ Features

-   **Full-Stack Architecture:** Decoupled React frontend and Node/Express REST API.
-   **Product Seeding:** Backend auto-populates the DB from the Fake Store API on first launch.
-   **Paginated Products:** `GET /api/products` is paginated for efficient frontend loading.
-   **Persistent Anonymous Cart:** Cart state is securely managed by the backend using `httpOnly` cookies.
-   **Smart Cart Logic:** Carts are only created when an item is first added and are auto-deleted when empty.
-   **Responsive UI:** Modern, mobile-first design built with Tailwind CSS and shadcn/ui.
-   **Server State Management:** React Query handles all data fetching, caching, and mutations.
-   **Mock Checkout:** A complete checkout flow that generates a mock receipt and clears the cart.
-   **Robust Error Handling:** User-friendly toast notifications for all API actions.
-   **Secure & Validated:** Backend features `httpOnly` cookies, CORS, and `express-validator` for input.

## 🚀 Getting Started

To run this project locally, you will need to run both the `backend` and `frontend` services simultaneously.

### Prerequisites

-   Node.js (v18+)
-   npm
-   MongoDB Connection String (you can get a free one from [MongoDB Atlas](https://www.mongodb.com/atlas/database))

### 1. Setup Backend (`/backend`)

First, get the API server running.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Create a .env file
cp .env.example .env
```

Now, open the new `.env` file and add your configuration:

**`backend/.env`**

```
PORT=5000
MONGODB_URI=<YOUR_MONGODB_CONNECTION_STRING>
CLIENT_URL=http://localhost:5173
```

**Note:** The `CLIENT_URL` must match the frontend's URL (Vite's default is `5173`).

```bash
# 4. Start the backend server
npm run dev
```

✅ The backend server should now be running at `http://localhost:8000`.

---

### 2\. Setup Frontend (`/frontend`)

Open a **new terminal window** to run the frontend.

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create a .env file
cp .env.example .env
```

Now, open the new `.env` file and point it to your backend:

**`frontend/.env`**

```
VITE_API_URL=http://localhost:5000/api
```

```bash
# 4. Start the frontend dev server
npm run dev
```

✅ The React app should now be running at `http://localhost:5173`.

You can now open `http://localhost:5173` in your browser to use the application.

## 📁 Project Structure

```
vibe-commerce-cart/
├── backend/          # Node.js, Express, MongoDB API
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── README.md     # (Detailed Backend README)
└── frontend/         # React, Vite, TypeScript UI
    ├── src/
    ├── .env.example
    ├── package.json
    └── README.md     # (Detailed Frontend README)
```

## 📝 Assignment Deliverables

-   **/backend:** Contains the complete Node.js API source code.
-   **/frontend:** Contains the complete React application source code.
-   **README.md:** This file, containing the project overview and setup instructions.
-   **Demo Video:** [Link to your 1-2 minute Loom/YouTube demo]
