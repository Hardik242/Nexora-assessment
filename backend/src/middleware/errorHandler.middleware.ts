import {Request, Response, NextFunction} from "express";
import {ApiError} from "../utils/ApiError";
import mongoose from "mongoose";

const errorHandler = (
    err: Error | ApiError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = 500;
    let message = "Internal Server Error";
    let errors: any[] = [];

    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors;
    } else if (err instanceof mongoose.Error.CastError) {
        statusCode = 400;
        message = `Invalid value for ${err.path}: ${err.value}`;
        errors = [{path: err.path, message: message}];
    } else if (err instanceof mongoose.Error.ValidationError) {
        statusCode = 400;
        message = "Validation Error";
        errors = Object.values(err.errors).map((el) => ({
            path: el.path,
            message: el.message,
        }));
    } else {
        message = err.message || message;
        if (process.env.NODE_ENV !== "production") {
            errors.push({stack: err.stack});
        }
    }

    res.status(statusCode).json({
        success: false,
        message,
        errors,
        data: null,
    });
};

export {errorHandler};
