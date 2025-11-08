import {Document, Schema, model, Types} from "mongoose";

interface ICartItem {
    productId: Types.ObjectId;
    quantity: number;
}

export interface ICart extends Document {
    items: ICartItem[];
    createdAt: Date;
}

const CartItemSchema = new Schema<ICartItem>(
    {
        productId: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {type: Number, required: true, min: 1, default: 1},
    },
    {_id: false}
);

const CartSchema = new Schema<ICart>(
    {
        items: [CartItemSchema],
    },
    {
        timestamps: true,
    }
);

export const Cart = model<ICart>("Cart", CartSchema);
