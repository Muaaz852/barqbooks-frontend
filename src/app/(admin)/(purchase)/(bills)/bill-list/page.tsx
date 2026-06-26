import Bills from "@/components/shared/bill-list/bill-list";
import { TableTypes } from "@/constants/table-type";

const BillList = () => {
  return (
    <Bills
      exportButton={{ show: true }}
      addButton={{ show: true, path: "/add-bill", label: "Add Bill" }}
      filterButton={{
        show: true,
        showAccount: true,
        showStatus: true,
        showDateRange: true,
        filterKey: TableTypes.PURCHASE_BILLS,
      }}
      pagination={{
        show: true,
        pageSize: 7,
        totalData: 100,
      }}
    />
  );
};

export default BillList;
