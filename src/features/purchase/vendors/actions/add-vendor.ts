import { VendorFormSchema } from "../schemas/vendor-schema";

export const addVendorAction = async (data: VendorFormSchema) => {
    try {
        return { data, message: "Added Vendor successfull", success: true };
    } catch (error) {
        throw error;
    }
};
