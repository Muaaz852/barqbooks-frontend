import { DatesRangeValue } from "@mantine/dates";
import { create } from "zustand";

type FilterState = {
  filters: Record<
    string,
    {
      selectedStatuses?: string[];
      selectedAccount?: string | null;
      selectedDateRange?: DatesRangeValue | null;
      selectedAmountRange?: string[];
      selectedCategory?: string | null;
      selectedVerification?: string | null;
    }
  >;
  setStatuses: (key: string, statuses: string[]) => void;
  removeStatus: (key: string, status: string) => void;
  setAccount: (key: string, account: string | null) => void;
  removeAccount: (key: string) => void;
  removeCategory: (key: string) => void;
  removeVerification: (key: string) => void;
  setDateRange: (key: string, dateRange: DatesRangeValue) => void;
  setAmountRange: (key: string, amountRange: string[]) => void;
  removeAmountRange: (key: string, amountRange: string) => void;
  setCategory: (key: string, category: string | null) => void;
  setVerification: (key: string, verify: string | null) => void;
  removeDateRange: (key: string) => void;
  reset: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: {},
  setStatuses: (key, statuses) =>
    set((state) => {
      return {
        filters: {
          ...state.filters,
          [key]: { ...state.filters[key], selectedStatuses: statuses },
        },
      };
    }),
  setAccount: (key, account) =>
    set((state) => {
      return {
        filters: {
          ...state.filters,
          [key]: { ...state.filters[key], selectedAccount: account },
        },
      };
    }),
  setDateRange: (key, dateRange) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: { ...state.filters[key], selectedDateRange: dateRange },
      },
    })),
  setAmountRange: (key, amountRange) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: {
          ...state.filters[key],
          selectedAmountRange: amountRange,
        },
      },
    })),
  setCategory: (key, category) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: {
          ...state.filters[key],
          selectedCategory: category,
        },
      },
    })),
  setVerification: (key, verify) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: {
          ...state.filters[key],
          selectedVerification: verify,
        },
      },
    })),
  removeStatus: (key, status) =>
    set((state) => {
      const currentStatuses = state.filters[key]?.selectedStatuses || [];
      return {
        filters: {
          ...state.filters,
          [key]: {
            ...state.filters[key],
            selectedStatuses: currentStatuses.filter((item) => item !== status),
          },
        },
      };
    }),
  removeAccount: (key) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: { ...state.filters[key], selectedAccount: null },
      },
    })),
  removeCategory: (key) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: { ...state.filters[key], selectedCategory: null },
      },
    })),
  removeVerification: (key) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: { ...state.filters[key], selectedVerification: null },
      },
    })),
  removeDateRange: (key) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: {
          ...state.filters[key],
          selectedDateRange: null,
        },
      },
    })),
  removeAmountRange: (key, amountRange) =>
    set((state) => {
      const currentAmount = state.filters[key]?.selectedAmountRange || [];
      return {
        filters: {
          ...state.filters,
          [key]: {
            ...state.filters[key],
            selectedAmountRange: currentAmount.filter(
              (item) => item !== amountRange
            ),
          },
        },
      };
    }),
  reset: () =>
    set({
      filters: {},
    }),
}));
