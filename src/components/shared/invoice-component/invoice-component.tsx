"use client";
import TableTemplate from "@/components/shared/table-template/table-template";
import theme from "@/constants/theme";
import { MRT_ColumnDef } from "mantine-react-table";
import { Badge } from "@mantine/core";
import DateTimeFormatter from "@/utils/dateTimeHelper";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "../table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";

export type InvoiceType = {
  id: string;
  invoices: { title: string; description: string };
  description: string;
  status: "Pending" | "Paid";
  date: { title: Date; description: string };
  dueDate: { title: Date; description: string };
  amount: number;
};

const invoiceData: InvoiceType[] = [
  {
    id: "inv-001",
    invoices: { title: "Website Redesign", description: "Google" },
    description: "Google",
    status: "Pending",
    date: {
      title: new Date(),
      description: DateTimeFormatter.getDateDescription(new Date()),
    },
    dueDate: {
      title: new Date("2025-04-10"),
      description: DateTimeFormatter.getDateDescription(new Date("2025-04-10")),
    },
    amount: 50,
  },
  {
    id: "inv-002",
    invoices: { title: "Internal CMS Tools", description: "Internal CMS" },
    description: "Sosro",
    status: "Paid",
    date: {
      title: new Date(),
      description: DateTimeFormatter.getDateDescription(new Date()),
    },
    dueDate: {
      title: new Date("2025-03-13"),
      description: DateTimeFormatter.getDateDescription(new Date("2025-03-13")),
    },
    amount: 500,
  },
  {
    id: "inv-003",
    invoices: { title: "Website Redesign", description: "Google" },
    description: "Google",
    status: "Pending",
    date: {
      title: new Date("2025-01-10"),
      description: DateTimeFormatter.getDateDescription(new Date("2025-01-10")),
    },
    dueDate: {
      title: new Date("2025-01-10"),
      description: DateTimeFormatter.getDateDescription(new Date("2025-01-10")),
    },
    amount: 30,
  },
];

type InvoiceProps = {
  seeAllButton?: {
    show?: boolean;
    path?: string;
  };
  addButton?: {
    show?: boolean;
    label?: string;
    path?: string;
  };
  filterButton: {
    show: boolean;
    showAccount?: boolean;
    showStatus?: boolean;
    showDateRange?: boolean;
    filterKey: string;
  };
  exportButton?: {
    show: boolean;
  };
  pagination?: {
    show?: boolean;
    pageSize?: number;
    totalData?: number;
  };
  searchInput?: {
    show: boolean;
    alignSearchInput?: "RIGHT" | "LEFT";
  };
};
const Invoices = ({
  seeAllButton,
  addButton,
  filterButton,
  exportButton,
  pagination,
  searchInput,
}: InvoiceProps) => {
  const router = useRouter();
  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-invoice/${id}`);
  };
  const invoiceColumns: MRT_ColumnDef<InvoiceType>[] = [
    {
      accessorFn: (row) => row.invoices.title,
      header: "Invoices",
      enableSorting: false,
      Cell: ({ cell }) => (
        <div className="tw-flex tw-flex-col tw-font-[500] tw-text-[14px]">
          <span>{cell.getValue<string>()}</span>
          <span className="tw-text-sm tw-text-barqbooks-secondary-color">
            {cell.row.original.invoices.description}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      enableSorting: false,
      Cell: ({ cell }) => (
        <span className="tw-text-barqbooks-secondary-color">
          {cell.getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      Cell: ({ cell }) => {
        const status = cell.getValue<string>();
        return (
          <Badge
            color={
              status === "Paid" ? theme.success.default : theme.danger.default
            }
            bg={status === "Paid" ? theme.success.light : theme.danger.light}
            variant="light"
            radius="md"
            size="lg"
            className="tw-text-sm tw-font-medium tw-px-3 tw-py-1"
          >
            {status}
          </Badge>
        );
      },
    },
    {
      accessorKey: "date",
      header: "Date",
      Cell: ({ cell }) => (
        <div className="tw-flex tw-flex-col">
          <span className="tw-text-barqbooks-secondary-color">
            {DateTimeFormatter.getFormatedDate(cell.row.original.date.title)}
          </span>
          <span className="tw-text-barqbooks-secondary-color tw-text-[12px] tw-font-[400]">
            {cell.row.original.date.description}
          </span>
        </div>
      ),
    },

    {
      accessorKey: "dueDate",
      header: "Due Date",
      Cell: ({ cell }) => (
        <div className="tw-flex tw-flex-col">
          <span className="tw-text-barqbooks-secondary-color">
            {DateTimeFormatter.getFormatedDate(cell.row.original.dueDate.title)}
          </span>
          <span className="tw-text-barqbooks-secondary-color tw-text-[12px] tw-font-[400]">
            {cell.row.original.dueDate.description}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "amount",
      size: 130,
      header: "Amount",
      Cell: ({ cell }) => {
        const formattedAmount = AmountFormatter.formatAmount(
          cell.getValue<number>(),
          "PKR"
        );

        return (
          <Badge
            color={theme.warning.default}
            bg={theme.warning.light}
            variant="light"
            radius="md"
            size="lg"
            className="tw-font-medium tw-text-sm tw-px-3 tw-py-1"
          >
            {formattedAmount}
          </Badge>
        );
      },
    },

    {
      accessorKey: "actions",
      enableSorting: false,
      header: "Actions",
      size: 70,
      Cell: ({ row }) => (
        <TableMenu
          edit={{ show: true, handleEdit: () => handleEdit(row.original.id) }}
        />
      ),
    },
  ];
  return (
    <TableTemplate
      data={invoiceData}
      columns={invoiceColumns}
      title={"Invoices"}
      placeholder={"Invoices"}
      seeAllButton={seeAllButton}
      filterButton={filterButton}
      pagination={pagination}
      addButton={addButton}
      exportButton={exportButton}
      searchInput={searchInput}
    />
  );
};

export default Invoices;
