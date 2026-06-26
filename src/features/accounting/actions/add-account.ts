import { AccountFormSchema } from "../schemas/account-schema";

export const addAccountAction = async (data: AccountFormSchema) => {
    try {
        return { data, message: "Added Account successfull", success: true };
    } catch (error) {
        throw error;
    }
};