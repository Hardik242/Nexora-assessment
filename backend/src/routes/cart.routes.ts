import {Router} from "express";
import {
    getCart,
    addToCart,
    removeFromCart,
    checkout,
} from "../controllers/cart.controller";
import {cartMiddleware} from "../middleware/cart.middleware";
import {
    addToCartValidator,
    removeFromCartValidator,
} from "../middleware/validation.middleware";

const router = Router();

router.use(cartMiddleware);

router.route("/").get(getCart).post(addToCartValidator, addToCart);

router.route("/checkout").post(checkout);

router.route("/:id").delete(removeFromCartValidator, removeFromCart);

export default router;
