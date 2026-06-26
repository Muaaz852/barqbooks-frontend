import { CustomerFormSchema } from "@/features/sales-payments/customers/schemas/customer-schema";
import { create } from "zustand";

type CustomerStore = {
    selectedCustomer: CustomerFormSchema | null;
    setSelectedCustomer: (customer: CustomerFormSchema) => void;
};

export const useCustomerStore = create<CustomerStore>((set) => ({
    selectedCustomer: {
        id: 1,
        customerName: "Nafees",
        type: "Contract",
        email: "nafees@gamil.com",
        phone: "03424523456"
    },
    setSelectedCustomer: (customer) => set({ selectedCustomer: customer }),
}));
