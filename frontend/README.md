# Vibe Commerce - Frontend Setup Guide

A modern, fully-featured e-commerce cart application built with React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

-   **Framework:** React 18
-   **Build Tool:** Vite
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS
-   **UI Components:** shadcn/ui
-   **Server State:** React Query (TanStack Query)
-   **Routing:** React Router v6

## 📋 Prerequisites

-   Node.js 18+ and npm
-   Backend API running on `http://localhost:5000` (or configure custom URL)

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install dependencies
npm install
```

### 2. Configure API URL

Create a `.env` file in the root directory:

```bash
VITE_API_URL=http://localhost:5000/api
```

**Note:** Update the URL to match your backend API endpoint.

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui base components
│   ├── Header.tsx      # App header with cart button
│   ├── ProductCard.tsx # Product display card
│   ├── CartSheet.tsx   # Sliding cart panel
│   ├── CheckoutDialog.tsx  # Checkout form modal
│   └── SuccessDialog.tsx   # Order confirmation modal
├── hooks/              # Custom React hooks
│   ├── useProducts.ts  # Products query hook
│   └── useCart.ts      # Cart mutations & queries
├── lib/                # Utilities and types
│   ├── api.ts         # API service functions
│   ├── types.ts       # TypeScript interfaces
│   └── utils.ts       # Helper functions
├── pages/              # Route pages
│   ├── Index.tsx      # Main products page
│   └── NotFound.tsx   # 404 page
└── App.tsx            # Root application component
```

## ✨ Features

### Products Page

-   ✅ Responsive grid layout (1-4 columns based on screen size)
-   ✅ Pagination with 20 products per page
-   ✅ Loading skeletons for better UX
-   ✅ Category badges and product details
-   ✅ Add to cart functionality

### Shopping Cart

-   ✅ Sliding sheet with cart contents
-   ✅ Real-time quantity and total updates
-   ✅ Remove items functionality
-   ✅ Empty cart state
-   ✅ Persistent cart using httpOnly cookies

### Checkout Process

-   ✅ Simple checkout form (name & email)
-   ✅ Mock receipt generation
-   ✅ Success confirmation modal
-   ✅ Automatic cart clearing after checkout

### Error Handling

-   ✅ Toast notifications for all actions
-   ✅ API error handling with user-friendly messages
-   ✅ Loading states throughout
-   ✅ Network error recovery

## 🎨 Design System

The application uses a custom design system defined in:

-   `src/index.css` - CSS variables for colors and shadows
-   `tailwind.config.ts` - Tailwind theme extensions

### Color Palette

-   **Primary:** Vibrant indigo blue (#4F6BF7)
-   **Accent:** Warm gold (#F7B84F)
-   **Success:** Fresh green
-   **Destructive:** Alert red

## 🔌 API Integration

The app connects to the following backend endpoints:

-   `GET /api/products?page={page}&limit={limit}` - Fetch products
-   `GET /api/cart` - Get current cart
-   `POST /api/cart` - Add item to cart
-   `DELETE /api/cart/:id` - Remove item from cart
-   `POST /api/cart/checkout` - Complete checkout

All cart operations use httpOnly cookies for session management.

## 🧪 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 📦 Key Dependencies

-   `react` & `react-dom` - UI library
-   `@tanstack/react-query` - Server state management
-   `react-router-dom` - Routing
-   `tailwindcss` - Utility-first CSS
-   `lucide-react` - Icon library
-   `@radix-ui/*` - Headless UI primitives (via shadcn/ui)

## 🔒 Security Features

-   ✅ Input validation with HTML5 form validation
-   ✅ TypeScript for type safety
-   ✅ Secure cookie handling (httpOnly cookies managed by backend)
-   ✅ Error boundary implementation ready

## 🚀 Production Build

```bash
# Build for production
npm run build

# The output will be in the `dist/` directory
# Deploy this directory to your hosting service
```

## 🎯 Future Enhancements

-   Product search and filtering
-   Product detail pages
-   Quantity adjustment in cart
-   Wishlist functionality
-   User reviews and ratings
-   Order history (with authentication)

## 📝 Notes

-   No authentication is implemented as per requirements
-   Cart persists using backend-managed cookies
-   Mock checkout process (no real payment integration)
-   Fully responsive design for mobile and desktop
-   Follows React best practices and clean architecture

## 🐛 Troubleshooting

### CORS Issues

Ensure your backend has CORS configured to accept requests from `http://localhost:5173`

### API Connection Failed

1. Verify backend is running on the configured URL
2. Check `.env` file has correct `VITE_API_URL`
3. Restart dev server after changing `.env`

### Cart Not Persisting

Ensure cookies are enabled in your browser and the backend is setting httpOnly cookies correctly.
