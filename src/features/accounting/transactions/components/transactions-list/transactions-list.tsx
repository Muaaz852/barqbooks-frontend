"use client";
import theme from "@/constants/theme";
import { Badge, Checkbox } from "@mantine/core";
import { useMemo, useState } from "react";
import { type MRT_ColumnDef } from "mantine-react-table";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";
import DateTimeFormatter from "@/utils/dateTimeHelper";

type TransactionsList = {
  id: string;
  category: string;
  description: string;
  account: string;
  date: Date;
  amount: number;
};

const data: TransactionsList[] = [
  {
    id: "1",
    category: "Invoice #001 | Payment from Customer Bill Google",
    description: "Bill #001 | Payment from Customer Umar Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 50,
  },

  {
    id: "2",
    category: "Bill #001 | Payment from Customer Umar Google",
    description: "Invoice #001 | Payment from Customer Bill Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 40,
  },
  {
    id: "3",
    category: "Invoice #001 | Payment from Customer Bill Google",
    description: "Bill #001 | Payment from Customer Umar Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 30,
  },
  {
    id: "4",
    category: "Bill #001 | Payment from Customer Umar Google",
    description: "Invoice #001 | Payment from Customer Bill Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 20,
  },
  {
    id: "5",
    category: "Invoice #001 | Payment from Customer Bill Google",
    description: "Bill #001 | Payment from Customer Umar Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 50,
  },

  {
    id: "6",
    category: "Bill #001 | Payment from Customer Umar Google",
    description: "Invoice #001 | Payment from Customer Bill Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 40,
  },
  {
    id: "7",
    category: "Invoice #001 | Payment from Customer Bill Google",
    description: "Bill #001 | Payment from Customer Umar Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 30,
  },
  {
    id: "8",
    category: "Bill #001 | Payment from Customer Umar Google",
    description: "Invoice #001 | Payment from Customer Bill Google",
    account: "Cash on Hand",
    date: new Date("2025-01-10"),
    amount: 20,
  },
];

type TransactionsListProps = {
  exportButton: {
    show: boolean;
  };
  filterButton: {
    show: boolean;
    filterKey: string;
    showAccount: boolean;
    showDateRange: boolean;
    showAmountRange: boolean;
    showCategory: boolean;
    showVerification: boolean;
  };
};

const TransactionsList = ({
  filterButton,
  exportButton,
}: TransactionsListProps) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const router = useRouter();

  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-vendor/${id}`);
  };
  const handleView = (id: string) => {
    if (!id) return;
    router.push(`/vender-detail/${id}`);
  };
  const columns = useMemo<MRT_ColumnDef<TransactionsList>[]>(
    () => [
      {
        accessorKey: "category",
        header: "Category",
        enableSorting: false,
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color tw-w-[10rem] tw-truncate">
            {row.original.category}
          </p>
        ),
      },
      {
        accessorKey: "description",
        header: "Description",
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color tw-w-[10rem] tw-truncate">
            {row.original.description}
          </p>
        ),
      },
      {
        accessorKey: "account",
        header: "Account",
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color">
            {row.original.account}
          </p>
        ),
      },
      {
        accessorKey: "date",
        header: "Date",
        enableSorting: false,
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color">
            {DateTimeFormatter.getFormatedDate(row.original.date)}
          </p>
        ),
      },
      {
        accessorKey: "amount",
        size: 220,
        header: "Amount",
        Cell: ({ row }) => {
          return (
            <div className="tw-flex tw-items-center tw-gap-[8px]">
              <Badge
                color={theme.warning.default}
                bg={theme.warning.light}
                variant="light"
                radius="md"
                size="lg"
                className="tw-font-medium tw-text-sm tw-px-3 tw-py-1"
              >
                {AmountFormatter.formatAmount(row.original.amount, "PKR")}
              </Badge>
            </div>
          );
        },
      },
      {
        accessorKey: "actions",
        enableSorting: false,
        header: "Actions",
        size: 70,
        Cell: ({ row }) => (
          <div className="tw-flex tw-items-center">
            <Checkbox
              radius={100}
              color={theme.primary.default}
              checked={checkedItems && checkedItems[row.original.id]}
              onChange={(event) => {
                const newChecked = event.currentTarget.checked;
                setCheckedItems((prev) => ({
                  ...prev,
                  [row.original.id]: newChecked,
                }));
              }}
            />
            <TableMenu
              edit={{
                show: true,
                handleEdit: () => handleEdit(row.original.id),
              }}
              view={{
                show: true,
                handleView: () => handleView(row.original.id),
              }}
            />
          </div>
        ),
      },
    ],
    [handleEdit, handleView]
  );

  return (
    <TableTemplate
      title={"Transaction"}
      placeholder={"Transactions..."}
      filterButton={filterButton}
      exportButton={exportButton}
      pagination={{
        show: true,
        pageSize: 7,
        totalData: 100,
      }}
      data={data}
      columns={columns}
    />
  );
};

export default TransactionsList;
