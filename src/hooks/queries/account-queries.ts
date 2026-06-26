import { addAccountAction } from "@/features/accounting/actions/add-account";
import { editAccountAction } from "@/features/accounting/actions/edit-account";
import { AccountFormSchema } from "@/features/accounting/schemas/account-schema";
import { useMutation } from "@tanstack/react-query";

export const useAddAccountQuery = () => {
    return useMutation({
        mutationFn: (data: AccountFormSchema) => {
            const response = addAccountAction(data);
            return response;
        },
    });
};

export const useEditAccountQuery = () => {
    return useMutation({
        mutationFn: (data: AccountFormSchema) => {
            const response = editAccountAction(data);
            return response;
        },
    });
};