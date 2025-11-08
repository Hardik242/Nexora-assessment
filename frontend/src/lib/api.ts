import {
    ApiResponse,
    ProductsResponse,
    CartResponse,
    CheckoutResponse,
} from "./types";

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "An error occurred");
    }

    return data;
}

export const api = {
    // Products
    getProducts: async (
        page = 1,
        limit = 20
    ): Promise<ApiResponse<ProductsResponse>> => {
        const response = await fetch(
            `${API_BASE_URL}/products?page=${page}&limit=${limit}`
        );
        return handleResponse<ProductsResponse>(response);
    },

    // Cart
    getCart: async (): Promise<ApiResponse<CartResponse>> => {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            credentials: "include",
        });
        return handleResponse<CartResponse>(response);
    },

    addToCart: async (
        productId: string,
        quantity: number
    ): Promise<ApiResponse<CartResponse>> => {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({productId, quantity}),
        });
        const result = await handleResponse<CartResponse>(response);
        return result;
    },

    removeFromCart: async (
        productId: string
    ): Promise<ApiResponse<CartResponse>> => {
        const response = await fetch(`${API_BASE_URL}/cart/${productId}`, {
            method: "DELETE",
            credentials: "include",
        });
        return handleResponse<CartResponse>(response);
    },

    checkout: async (): Promise<ApiResponse<CheckoutResponse>> => {
        const response = await fetch(`${API_BASE_URL}/cart/checkout`, {
            method: "POST",
            credentials: "include",
        });
        return handleResponse<CheckoutResponse>(response);
    },
};
