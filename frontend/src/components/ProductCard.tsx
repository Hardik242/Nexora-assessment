import {ShoppingCart, Plus, Minus} from "lucide-react";
import {useState} from "react";
import {Card, CardContent, CardFooter} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Product} from "@/lib/types";
import {useAddToCart} from "@/hooks/useCart";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({product}: ProductCardProps) {
    const [quantity, setQuantity] = useState(1);
    const addToCart = useAddToCart();

    const handleAddToCart = () => {
        addToCart.mutate({productId: product._id, quantity});
    };

    const incrementQuantity = () => setQuantity((q) => q + 1);
    const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

    return (
        <Card className="group overflow-hidden transition-all hover:shadow-lg flex flex-col">
            <div className="aspect-square overflow-hidden bg-muted">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105"
                />
            </div>
            <CardContent className="p-4 flex-1 flex flex-col">
                <Badge variant="secondary" className="mb-2 text-xs w-fit">
                    {product.category}
                </Badge>
                <h3 className="font-semibold line-clamp-2 mb-2">
                    {product.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-bold text-primary">
                        ${product.price.toFixed(2)}
                    </span>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex-col gap-2">
                <div className="flex items-center justify-center gap-2 w-full">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={decrementQuantity}
                        disabled={quantity === 1}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold">
                        {quantity}
                    </span>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={incrementQuantity}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                <Button
                    className="w-full"
                    onClick={handleAddToCart}
                    disabled={addToCart.isPending}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {addToCart.isPending ? "Adding..." : "Add to Cart"}
                </Button>
            </CardFooter>
        </Card>
    );
}
