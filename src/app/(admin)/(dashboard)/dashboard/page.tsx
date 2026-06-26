import Bills from "@/components/shared/bill-list/bill-list";
import Invoices from "@/components/shared/invoice-component/invoice-component";
import { TableTypes } from "@/constants/table-type";

const Dashboard = () => {
  return (
    <div className="tw-flex tw-flex-col tw-gap-4">
      <Invoices
        seeAllButton={{ show: true, path: "/invoice" }}
        filterButton={{
          show: true,
          showAccount: true,
          showStatus: true,
          showDateRange: true,
          filterKey: TableTypes.DASHBOARD_INVOICES,
        }}
        pagination={{
          show: true,
          pageSize: 7,
          totalData: 100,
        }}
      />
      <Bills
        seeAllButton={{ show: true, path: "/bill-list" }}
        filterButton={{
          show: true,
          showAccount: true,
          showStatus: true,
          showDateRange: true,
          filterKey: TableTypes.DASHBOARD_BILLS,
        }}
        pagination={{
          show: true,
          pageSize: 4,
          totalData: 100,
        }}
      />
      {/* // <div className="sm:tw-flex tw-gap-4"> */}
      {/* <DailyAverageCard data={dailyAverage.expense} />
      <DailyAverageCard data={dailyAverage.income} /> */}
      {/* </div> */}
    </div>
  );
};

export default Dashboard;
