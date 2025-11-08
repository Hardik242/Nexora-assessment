import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useProducts(page: number = 1, limit: number = 20) {
  return useQuery({
    queryKey: ["products", page, limit],
    queryFn: () => api.getProducts(page, limit),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
