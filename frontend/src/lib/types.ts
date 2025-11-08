export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: {
    _id: string;
    name: string;
    price: number;
    image: string;
  };
  quantity: number;
}

export interface Cart {
  _id: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

export interface ApiResponse<T> {
  statusCode?: number;
  success: boolean;
  message: string;
  data: T;
  errors?: Array<{
    type: string;
    value: string;
    msg: string;
    path: string;
    location: string;
  }>;
}

export interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
}

export interface CartResponse {
  cart: Cart;
  total: number;
}

export interface CheckoutResponse {
  cartItems: CartItem[];
  totalAmount: number;
  checkoutTimestamp: string;
}
