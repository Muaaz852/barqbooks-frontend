import { InvoiceFormSchema } from "@/features/sales-payments/invoices/schemas/invoice-schema";
import { create } from "zustand";

type InvoiceStore = {
    selectedInvoice: InvoiceFormSchema | null;
    setSelectedInvoice: (invoice: InvoiceFormSchema) => void;
};

export const useInvoiceStore = create<InvoiceStore>((set) => ({
    selectedInvoice: {
        customer: "Azeem",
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
    setSelectedInvoice: (invoice) => set({ selectedInvoice: invoice }),
}));
