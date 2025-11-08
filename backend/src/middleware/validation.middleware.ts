import {Request, Response, NextFunction} from "express";
import {body, param, validationResult} from "express-validator";
import {ApiError} from "../utils/ApiError";
import {asyncHandler} from "../utils/asyncHandler";

const handleValidationErrors = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new ApiError(400, "Validation failed", errors.array());
    }
    next();
};

const addToCartValidator = [
    body("productId")
        .notEmpty()
        .withMessage("Product ID is required")
        .isMongoId()
        .withMessage("Invalid Product ID"),
    body("quantity")
        .optional()
        .isInt({min: 1})
        .withMessage("Quantity must be a positive integer")
        .toInt(),
    handleValidationErrors,
];

const removeFromCartValidator = [
    param("id")
        .notEmpty()
        .withMessage("Product ID is required")
        .isMongoId()
        .withMessage("Invalid Product ID"),
    handleValidationErrors,
];

export {addToCartValidator, removeFromCartValidator};
