import CustomersList from "@/features/sales-payments/customers/components/customers-list/customers-list";

const Customers = () => {
  return (
    <CustomersList
      filterButton={{
        show: true,
        filterKey: "customerName",
        showAccount: true,
        showStatus: false,
        showDateRange: true,
      }}
      addButton={{
        show: true,
        label: "Add Customer",
        path: "/add-customer",
      }}
    />
  );
};

export default Customers;
