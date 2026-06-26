import { AccountFormSchema } from "../schemas/account-schema";

export const editAccountAction = async (data: AccountFormSchema) => {
    try {
        return { data, message: "Updated Account successfull", success: true };
    } catch (error) {
        throw error;
    }
};
