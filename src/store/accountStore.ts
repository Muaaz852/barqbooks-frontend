
import { AccountFormSchema } from "@/features/accounting/schemas/account-schema";
import { create } from "zustand";

type AccountStore = {
    selectedAccount: AccountFormSchema | null;
    setSelectedAccount: (account: AccountFormSchema) => void;
};

export const useAccountStore = create<AccountStore>((set) => ({
    selectedAccount: {
        id: 1,
        title: "Wireless Headphones",
        type: "Saving",
        description: "High-quality noise-canceling wireless headphones with long battery life.",
    },
    setSelectedAccount: (account) => set({ selectedAccount: account }),
}));
