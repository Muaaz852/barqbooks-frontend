import Invoices from "@/components/shared/invoice-component/invoice-component";
import { TableTypes } from "@/constants/table-type";

const InvoiceList = () => {
  return (
    <Invoices
      exportButton={{ show: true }}
      addButton={{ show: true, path: "/add-invoice", label: "Add Invoice" }}
      filterButton={{
        show: true,
        showAccount: true,
        showStatus: true,
        showDateRange: true,
        filterKey: TableTypes.SALES_INVOICES,
      }}
      pagination={{
        show: true,
        pageSize: 7,
        totalData: 100,
      }}
    />
  );
};

export default InvoiceList;
