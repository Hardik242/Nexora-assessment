import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { data: cartData } = useCart();
  
  const cartItemsCount = cartData?.data?.cart?.items?.reduce(
    (total, item) => total + item.quantity,
    0
  ) || 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">Vibe Commerce</h1>
        </div>
        
        <Button
          variant="outline"
          size="default"
          className="relative"
          onClick={onCartClick}
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          <span>Cart</span>
          {cartItemsCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs font-bold"
            >
              {cartItemsCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}
