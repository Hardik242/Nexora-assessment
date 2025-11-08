import {useEffect, useState} from "react";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {Header} from "@/components/Header";
import {ProductCard} from "@/components/ProductCard";
import {ProductSkeleton} from "@/components/ProductSkeleton";
import {CartSheet} from "@/components/CartSheet";
import {CheckoutDialog} from "@/components/CheckoutDialog";
import {SuccessDialog} from "@/components/SuccessDialog";
import {Button} from "@/components/ui/button";
import {useProducts} from "@/hooks/useProducts";
import {CheckoutResponse} from "@/lib/types";

const Index = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [cartOpen, setCartOpen] = useState(false);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [successOpen, setSuccessOpen] = useState(false);
    const [receipt, setReceipt] = useState<CheckoutResponse | null>(null);

    const {data, isLoading, isError, isFetched} = useProducts(currentPage, 20);

    useEffect(() => {
        window.scroll({top: 0});
    }, [isFetched]);

    const products = data?.data?.products || [];
    const pagination = data?.data?.pagination;

    const handleCheckoutSuccess = (receiptData: CheckoutResponse) => {
        setReceipt(receiptData);
        setSuccessOpen(true);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header onCartClick={() => setCartOpen(true)} />

            <main className="container py-8">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">
                        Shop All Products
                    </h2>
                    <p className="text-muted-foreground">
                        Discover our collection of quality products
                    </p>
                </div>

                {isError ? (
                    <div className="text-center py-12">
                        <p className="text-destructive mb-4">
                            Failed to load products
                        </p>
                        <Button onClick={() => window.location.reload()}>
                            Try Again
                        </Button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {isLoading
                                ? Array.from({length: 8}).map((_, i) => (
                                      <ProductSkeleton key={i} />
                                  ))
                                : products.map((product) => (
                                      <ProductCard
                                          key={product._id}
                                          product={product}
                                      />
                                  ))}
                        </div>

                        {pagination && pagination.totalPages > 1 && (
                            <div className="flex items-center justify-center gap-2 mt-8">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() =>
                                        setCurrentPage((p) =>
                                            Math.max(1, p - 1)
                                        )
                                    }
                                    disabled={currentPage === 1 || isLoading}>
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>

                                <div className="flex items-center gap-2">
                                    {Array.from(
                                        {length: pagination.totalPages},
                                        (_, i) => i + 1
                                    ).map((page) => (
                                        <Button
                                            key={page}
                                            variant={
                                                currentPage === page
                                                    ? "default"
                                                    : "outline"
                                            }
                                            size="icon"
                                            onClick={() => setCurrentPage(page)}
                                            disabled={isLoading}>
                                            {page}
                                        </Button>
                                    ))}
                                </div>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() =>
                                        setCurrentPage((p) =>
                                            Math.min(
                                                pagination.totalPages,
                                                p + 1
                                            )
                                        )
                                    }
                                    disabled={
                                        currentPage === pagination.totalPages ||
                                        isLoading
                                    }>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </main>

            <CartSheet
                open={cartOpen}
                onOpenChange={setCartOpen}
                onCheckout={() => setCheckoutOpen(true)}
            />

            <CheckoutDialog
                open={checkoutOpen}
                onOpenChange={setCheckoutOpen}
                onSuccess={handleCheckoutSuccess}
            />

            <SuccessDialog
                open={successOpen}
                onOpenChange={setSuccessOpen}
                receipt={receipt}
            />
        </div>
    );
};

export default Index;
