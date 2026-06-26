import { VendorFormSchema } from "../schemas/vendor-schema";

export const editVendorAction = async (data: VendorFormSchema) => {
    try {
        return { data, message: "Updated Vendor successfull", success: true };
    } catch (error) {
        throw error;
    }
};
