"use client";
import theme from "@/constants/theme";
import { Badge } from "@mantine/core";
import { useMemo } from "react";
import { type MRT_ColumnDef } from "mantine-react-table";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";

type AccountListType = {
  id: string;
  name: string;
  description: string;
  type: "Current" | "Saving";
  code: number;
  amount: number;
};

const data: AccountListType[] = [
  {
    id: "1",
    name: "Cash on hand",
    description: "Company's main account",
    type: "Current",
    code: 1001,
    amount: 10000,
  },
  {
    id: "2",
    name: "Savings Reserve",
    description: "Long-term savings account",
    type: "Saving",
    code: 1002,
    amount: 5000,
  },
  {
    id: "4",
    name: "Emergency Fund",
    description: "Reserved for emergencies",
    type: "Saving",
    code: 1004,
    amount: 78000,
  },
];

type AccountListProps = {
  filterButton: {
    show: boolean;
    filterKey: string;
    showAmountRange?: boolean;
  };
  addButton?: {
    show?: boolean;
    label?: string;
    path?: string;
  };
};

const AccountList = ({ filterButton, addButton }: AccountListProps) => {
  const router = useRouter();

  const handleDelete = (id: string) => {
    if (!id) return;
  };

  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-account/${id}`);
  };

  const handleView = (id: string) => {
    if (!id) return;
    router.push(`/account-detail/${id}`);
  };

  const columns = useMemo<MRT_ColumnDef<AccountListType>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        enableSorting: false,
      },
      {
        accessorKey: "description",
        header: "Description",
        enableSorting: false,
      },
      {
        accessorKey: "type",
        header: "Type",
      },
      {
        accessorKey: "code",
        header: "Code",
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
          <TableMenu
            deleteItem={{
              show: true,
              handleDelete: () => handleDelete(row.original.id),
            }}
            edit={{ show: true, handleEdit: () => handleEdit(row.original.id) }}
            view={{
              show: true,
              handleView: () => handleView(row.original.id),
            }}
          />
        ),
      },
    ],
    []
  );

  return (
    <TableTemplate
      title={"Char Of Accounts"}
      placeholder={"Account..."}
      filterButton={filterButton}
      addButton={addButton}
      pagination={{
        show: true,
        pageSize: 4,
        totalData: 100,
      }}
      data={data}
      columns={columns}
    />
  );
};

export default AccountList;
