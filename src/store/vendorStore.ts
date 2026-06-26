import { VendorFormSchema } from "@/features/purchase/vendors/schemas/vendor-schema";
import { create } from "zustand";

type CustomerStore = {
    selectedVendor: VendorFormSchema | null;
    setSelectedCustomer: (vendor: VendorFormSchema) => void;
};

export const useVendorStore = create<CustomerStore>((set) => ({
    selectedVendor: {
        id: 1,
        vendorName: "Nafees",
        type: "Contract",
        email: "nafees@gamil.com",
        phone: "03424523456"
    },
    setSelectedCustomer: (vendor) => set({ selectedVendor: vendor }),
}));
