import axios from "axios";
import {Product, IProduct} from "../models/product.model";

interface FakeStoreProduct {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}

export const seedProducts = async () => {
    try {
        const productCount = await Product.countDocuments();
        if (productCount > 60) {
            console.log("🌱 Products already seeded. Skipping.");
            return;
        }

        console.log("🌱 Seeding products from Fake Store API...");
        const response = await axios.get<FakeStoreProduct[]>(
            "https://fakestoreapi.com/products"
        );
        const productsToSave: Partial<IProduct>[] = response.data.map(
            (product) => ({
                name: product.title,
                price: product.price,
                description: product.description,
                image: product.image,
                category: product.category,
            })
        );

        await Product.insertMany(productsToSave);
        console.log(
            `🌱 Successfully seeded ${productsToSave.length} products.`
        );
    } catch (error) {
        console.error("❌ Error seeding products:", error);
    }
};
