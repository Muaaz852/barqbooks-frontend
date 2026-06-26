import { TableTypes } from "@/constants/table-type";
import AccountList from "@/features/accounting/components/account-list/account-list";

const ChartOfAccounts = () => {
  return (
    <AccountList
      filterButton={{
        show: true,
        filterKey: TableTypes.ACCOUNTING_CHART_OF_ACCOUNTS,
        showAmountRange: true,
      }}
      addButton={{
        show: true,
        path: "/add-account",
        label: "Add New Account",
      }}
    />
  );
};

export default ChartOfAccounts;
