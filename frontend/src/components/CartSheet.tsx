import {Trash2, ShoppingBag, Plus, Minus} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {Button} from "@/components/ui/button";
import {ScrollArea} from "@/components/ui/scroll-area";
import {Separator} from "@/components/ui/separator";
import {useCart, useRemoveFromCart, useAddToCart} from "@/hooks/useCart";

interface CartSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCheckout: () => void;
}

export function CartSheet({open, onOpenChange, onCheckout}: CartSheetProps) {
    const {data: cartData, isLoading} = useCart();
    const removeFromCart = useRemoveFromCart();
    const addToCart = useAddToCart();

    const cart = cartData?.data?.cart;
    const total = cartData?.data?.total || 0;
    const isEmpty = !cart?.items || cart.items.length === 0;

    const handleRemove = (productId: string) => {
        removeFromCart.mutate(productId);
    };

    const handleUpdateQuantity = (
        productId: string,
        currentQuantity: number,
        change: number
    ) => {
        const newQuantity = currentQuantity + change;
        if (newQuantity > 0) {
            addToCart.mutate({productId, quantity: change});
        }
    };

    const handleCheckout = () => {
        onOpenChange(false);
        onCheckout();
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="flex flex-col w-full sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle>Shopping Cart</SheetTitle>
                    <SheetDescription>
                        {isEmpty
                            ? "Your cart is empty"
                            : `${cart.items.length} item(s) in cart`}
                    </SheetDescription>
                </SheetHeader>

                {isLoading ? (
                    <div className="flex-1 flex items-center justify-center">
                        <p className="text-muted-foreground">Loading cart...</p>
                    </div>
                ) : isEmpty ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4">
                        <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                        <p className="text-muted-foreground">
                            Your cart is empty
                        </p>
                        <Button onClick={() => onOpenChange(false)}>
                            Continue Shopping
                        </Button>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-1 -mx-6 px-6">
                            <div className="space-y-4">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.productId._id}
                                        className="flex gap-4">
                                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                                            <img
                                                src={item.productId.image}
                                                alt={item.productId.name}
                                                loading="lazy"
                                                className="h-full w-full object-contain p-2"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium line-clamp-2">
                                                {item.productId.name}
                                            </h4>
                                            <div className="flex items-center gap-2 mt-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-6 w-6"
                                                    onClick={() =>
                                                        handleUpdateQuantity(
                                                            item.productId._id,
                                                            item.quantity,
                                                            -1
                                                        )
                                                    }
                                                    disabled={
                                                        item.quantity === 1 ||
                                                        addToCart.isPending
                                                    }>
                                                    <Minus className="h-3 w-3" />
                                                </Button>
                                                <span className="text-sm font-medium w-8 text-center">
                                                    {item.quantity}
                                                </span>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-6 w-6"
                                                    onClick={() =>
                                                        handleUpdateQuantity(
                                                            item.productId._id,
                                                            item.quantity,
                                                            1
                                                        )
                                                    }
                                                    disabled={
                                                        addToCart.isPending
                                                    }>
                                                    <Plus className="h-3 w-3" />
                                                </Button>
                                            </div>
                                            <p className="text-sm font-semibold text-primary mt-2">
                                                $
                                                {(
                                                    item.productId.price *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </p>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="flex-shrink-0"
                                            onClick={() =>
                                                handleRemove(item.productId._id)
                                            }
                                            disabled={removeFromCart.isPending}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="space-y-4 pt-4">
                            <Separator />
                            <div className="flex items-center justify-between text-lg font-semibold">
                                <span>Total</span>
                                <span className="text-primary">
                                    ${total.toFixed(2)}
                                </span>
                            </div>
                            <Button
                                className="w-full"
                                size="lg"
                                onClick={handleCheckout}>
                                Proceed to Checkout
                            </Button>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
