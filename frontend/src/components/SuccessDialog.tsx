import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckoutResponse } from "@/lib/types";

interface SuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  receipt: CheckoutResponse | null;
}

export function SuccessDialog({ open, onOpenChange, receipt }: SuccessDialogProps) {
  if (!receipt) return null;

  const formattedDate = new Date(receipt.checkoutTimestamp).toLocaleString();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>
          <DialogTitle className="text-center text-2xl">Order Complete!</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <p className="text-center text-muted-foreground">
            Thank you for your purchase. Your order has been confirmed.
          </p>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold">Order Summary</h3>
            
            <div className="space-y-2">
              {receipt.cartItems.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.productId.name} × {item.quantity}
                  </span>
                  <span className="font-medium">
                    ${(item.productId.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span className="text-primary">${receipt.totalAmount.toFixed(2)}</span>
            </div>

            <div className="text-xs text-muted-foreground text-center pt-2">
              Order placed on {formattedDate}
            </div>
          </div>

          <Button
            className="w-full"
            onClick={() => onOpenChange(false)}
          >
            Continue Shopping
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
