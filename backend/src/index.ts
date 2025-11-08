// src/index.ts
import "dotenv/config";
import express, {Express, Request, Response} from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import {errorHandler} from "./middleware/errorHandler.middleware";
import {seedProducts} from "./utils/seedProducts";

import productRouter from "./routes/product.routes";
import cartRouter from "./routes/cart.routes";

const app: Express = express();
const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin: [
            process.env.CLIENT_URL as string,
            "https://preview--shopdash-quest.lovable.app",
            "https://0a199621-c10a-4091-9bfd-e6586808029a.lovableproject.com",
            "https://id-preview--0a199621-c10a-4091-9bfd-e6586808029a.lovable.app",
        ],
        credentials: true,
    })
);
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({status: "UP", message: "Server is healthy"});
});

app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);

app.use(errorHandler);

const startServer = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error("MONGODB_URI is not defined in .env file");
        }

        await mongoose.connect(mongoUri);
        console.log("🎉 Connected to MongoDB!");

        await seedProducts();

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB", error);
        process.exit(1);
    }
};

startServer();
