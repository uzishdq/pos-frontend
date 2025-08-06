// src/hooks/useProducts.ts
import { http } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await http.get("/products");
      return res.data.data;
    },
    staleTime: 1000 * 60 * 5, // cache selama 5 menit
    retry: 1,
  });
}
