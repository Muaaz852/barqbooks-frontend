
import { ProductFormSchema } from "@/features/sales-payments/products/schemas/product-schema";
import { create } from "zustand";

type ProductStore = {
    selectedProduct: ProductFormSchema | null;
    setSelectedProduct: (product: ProductFormSchema) => void;
};

export const useProductStore = create<ProductStore>((set) => ({
    selectedProduct: {
        id: 1,
        title: "Wireless Headphones",
        price: 9900,
        description: "High-quality noise-canceling wireless headphones with long battery life.",
    },
    setSelectedProduct: (product) => set({ selectedProduct: product }),
}));
