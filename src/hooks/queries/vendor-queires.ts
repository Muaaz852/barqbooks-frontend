import { addVendorAction } from "@/features/purchase/vendors/actions/add-vendor";
import { editVendorAction } from "@/features/purchase/vendors/actions/edit-vendor";
import { VendorFormSchema } from "@/features/purchase/vendors/schemas/vendor-schema";
import { useMutation } from "@tanstack/react-query";

export const useAddVendorQuery = () => {
    return useMutation({
        mutationFn: (data: VendorFormSchema) => {
            const response = addVendorAction(data);
            return response;
        },
    });
};

export const useEditVendorQuery = () => {
    return useMutation({
        mutationFn: (data: VendorFormSchema) => {
            const response = editVendorAction(data);
            return response;
        },
    });
};