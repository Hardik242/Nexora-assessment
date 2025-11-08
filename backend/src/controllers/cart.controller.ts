import {Request, Response} from "express";
import {asyncHandler} from "../utils/asyncHandler";
import {Cart} from "../models/cart.model";
import {Product} from "../models/product.model";
import {ApiError} from "../utils/ApiError";
import {ApiResponse} from "../utils/ApiResponse";
import mongoose from "mongoose";

const CART_ID_COOKIE = "cartId";
const COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 30; // 30 days

const getCartDetails = async (cartId: string) => {
    const cart = await Cart.findById(cartId).populate({
        path: "items.productId",
        model: "Product",
        select: "name price image",
    });

    if (!cart) {
        return {cart: null, total: 0};
    }

    let total = 0;
    const validItems = cart.items.filter((item) => {
        if (item.productId && (item.productId as any).price) {
            total += (item.productId as any).price * item.quantity;
            return true;
        }
        return false;
    });

    cart.items = validItems;
    return {cart, total};
};

const getCart = asyncHandler(async (req: Request, res: Response) => {
    const cartId = req.cartId;
    if (!cartId) {
        return res
            .status(200)
            .json(new ApiResponse(200, null, "No active cart found"));
    }

    const {cart, total} = await getCartDetails(cartId);

    if (!cart) {
        res.cookie(CART_ID_COOKIE, undefined, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "none",
            maxAge: COOKIE_MAX_AGE,
        });
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    null,
                    "No active cart found, cookie cleared"
                )
            );
    }

    res.status(200).json(
        new ApiResponse(200, {cart, total}, "Cart retrieved successfully")
    );
});

const addToCart = asyncHandler(async (req: Request, res: Response) => {
    const {productId, quantity = 1} = req.body;
    let cartId = req.cartId;

    const product = await Product.findById(productId);
    if (!product) {
        throw new ApiError(404, "Product not found");
    }

    let cart;
    if (cartId) {
        cart = await Cart.findById(cartId);
    }

    if (!cart) {
        cart = new Cart({items: []});
    }

    const existingItemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
        cart.items[existingItemIndex].quantity += quantity;
    } else {
        cart.items.push({
            productId: new mongoose.Types.ObjectId(productId),
            quantity,
        });
    }

    await cart.save();

    if (!cartId) {
        // @ts-ignore
        res.cookie(CART_ID_COOKIE, cart._id.toString(), {
            httpOnly: true,
            secure: process.env.NODE_ENV !== "development",
            sameSite: "none",
            maxAge: COOKIE_MAX_AGE,
        });
    }

    const {cart: updatedCart, total} = await getCartDetails(
        // @ts-ignore
        cart._id.toString()
    );

    res.status(200).json(
        new ApiResponse(
            200,
            {cart: updatedCart, total},
            "Item added to cart successfully"
        )
    );
});

const removeFromCart = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.id;
    const cartId = req.cartId;

    if (!cartId) {
        throw new ApiError(400, "No active cart to remove items from");
    }

    const cart = await Cart.findById(cartId);
    if (!cart) {
        res.clearCookie(CART_ID_COOKIE);
        throw new ApiError(404, "Cart not found, cookie cleared");
    }

    cart.items = cart.items.filter(
        (item) => item.productId.toString() !== productId
    );

    if (cart.items.length === 0) {
        await Cart.findByIdAndDelete(cartId);
        res.clearCookie(CART_ID_COOKIE);
        return res
            .status(200)
            .json(
                new ApiResponse(
                    200,
                    null,
                    "Item removed and cart is now empty. Cart deleted."
                )
            );
    }

    await cart.save();
    const {cart: updatedCart, total} = await getCartDetails(cartId);

    res.status(200).json(
        new ApiResponse(
            200,
            {cart: updatedCart, total},
            "Item removed from cart successfully"
        )
    );
});

const checkout = asyncHandler(async (req: Request, res: Response) => {
    const cartId = req.cartId;
    if (!cartId) {
        throw new ApiError(400, "No active cart to checkout");
    }

    const {cart, total} = await getCartDetails(cartId);
    if (!cart || cart.items.length === 0) {
        throw new ApiError(400, "Cannot checkout an empty cart");
    }

    const receipt = {
        cartItems: cart.items,
        totalAmount: total,
        checkoutTimestamp: new Date(),
    };

    await Cart.findByIdAndDelete(cartId);
    res.clearCookie(CART_ID_COOKIE);

    res.status(200).json(
        new ApiResponse(
            200,
            receipt,
            "Checkout successful. Your cart is cleared."
        )
    );
});

export {getCart, addToCart, removeFromCart, checkout};
