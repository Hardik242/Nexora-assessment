import {Document, Schema, model} from "mongoose";

export interface IProduct extends Document {
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
}

const ProductSchema = new Schema<IProduct>(
    {
        name: {type: String, required: true},
        price: {type: Number, required: true},
        description: {type: String, required: true},
        image: {type: String, required: true},
        category: {type: String, required: true},
    },
    {
        timestamps: true,
    }
);

export const Product = model<IProduct>("Product", ProductSchema);
