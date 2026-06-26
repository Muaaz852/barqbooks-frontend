import report from "../../public/images/Report.svg";
import salespayment from "../../public/images/Salespayment.svg";
import dashboard from "../../public/images/dashboard.svg";
import purchase from "../../public/images/Purchase.svg";
import accounting from "../../public/images/Accounting.svg";

export const linkdata = [
  { label: "Dashboard", icon: dashboard, link: "/dashboard" },
  {
    label: "Sales & Payments",
    icon: salespayment,
    links: [
      { label: "Invoice", link: "/invoice" },
      { label: "Customers", link: "/customers-list" },
      { label: "Products", link: "/products-list" },
    ],
  },
  {
    label: "Purchase",
    icon: purchase,
    links: [
      { label: "Bill", link: "/bill-list" },
      { label: "Vendors", link: "/vendors-list" },
      { label: "Products", link: "/products-list" },
    ],
  },
  {
    label: "Accounting",
    icon: accounting,
    links: [
      { label: "Chart of Accounts", link: "/chart-of-accounts" },
      { label: "Transactions", link: "/transactions-list" },
    ],
  },
  { label: "Reports", icon: report },
];
