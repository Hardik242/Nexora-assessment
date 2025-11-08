import {Request, Response} from "express";
import {asyncHandler} from "../utils/asyncHandler";
import {Product} from "../models/product.model";
import {ApiError} from "../utils/ApiError";

const getAllProducts = asyncHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const products = await Product.find().skip(skip).limit(limit);
    const totalProducts = await Product.countDocuments();
    const totalPages = Math.ceil(totalProducts / limit);

    if (!products) {
        throw new ApiError(404, "No products found");
    }

    res.status(200).json({
        success: true,
        message: "Products retrieved successfully",
        data: {
            products,
            pagination: {
                totalProducts,
                totalPages,
                currentPage: page,
                limit,
            },
        },
    });
});

export {getAllProducts};
