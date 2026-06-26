import { BillFormSchema } from "@/features/purchase/bills/schemas/bill-schema";
import { create } from "zustand";

type BillStore = {
    selectedBill: BillFormSchema | null;
    setSelectedBill: (bill: BillFormSchema) => void;
};

export const useBillStore = create<BillStore>((set) => ({
    selectedBill: {
        vendor: "Azeem",
        title: "Website Development",
        date: new Date("2024-08-01"),
        dueDate: new Date("2024-08-15"),
        items: [
            {
                id: "1",
                item: "Landing Page Design",
                price: 500,
                description: "Custom landing page with responsive design",
                quantity: 1,
                discountType: "Percentage",
                discountValue: 10,
            },
            {
                id: "2",
                item: "SEO Optimization",
                price: 300,
                description: "On-page and off-page SEO improvements",
                quantity: 1,
                discountType: "Percentage",
                discountValue: 10,
            },
        ],
    },
    setSelectedBill: (bill) => set({ selectedBill: bill }),
}));
