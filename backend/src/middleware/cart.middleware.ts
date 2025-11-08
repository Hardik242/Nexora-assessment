import {Request, Response, NextFunction} from "express";
import {asyncHandler} from "../utils/asyncHandler";
import {Cart} from "../models/cart.model";
import mongoose from "mongoose";

const CART_ID_COOKIE = "cartId";

export const cartMiddleware = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const cartId = req.cookies[CART_ID_COOKIE];

        if (!cartId || !mongoose.Types.ObjectId.isValid(cartId)) {
            res.clearCookie(CART_ID_COOKIE);
            return next();
        }

        const cart = await Cart.findById(cartId);
        if (!cart) {
            res.clearCookie(CART_ID_COOKIE);
            return next();
        }

        req.cartId = cartId;
        next();
    }
);
