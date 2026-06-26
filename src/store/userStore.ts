import { create } from 'zustand';



type UserStoreState = {
    isLoading: boolean;
};


type UserStoreActions = {
    setLoading: (value: boolean) => void;
};


type UserStore = UserStoreState & UserStoreActions;


const useUserStore = create<UserStore>((set) => ({
    // STATE
    isLoading: false,


    // ACTIONS
    setLoading: (value: boolean) => {
        set(() => ({
            isLoading: value,
        }))
    },
}));

export default useUserStore;