import { TableTypes } from "@/constants/table-type";
import TransactionsList from "@/features/accounting/transactions/components/transactions-list/transactions-list";

const Transactions = () => {
  return (
    <TransactionsList
      exportButton={{ show: true }}
      filterButton={{
        show: true,
        showAccount: true,
        showDateRange: true,
        showAmountRange: true,
        showCategory: true,
        showVerification: true,
        filterKey: TableTypes.ACCOUNTING_TRANSACTIONS,
      }}
    />
  );
};

export default Transactions;
