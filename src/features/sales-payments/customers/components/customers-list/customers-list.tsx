"use client";
import theme from "@/constants/theme";
import { Badge } from "@mantine/core";
import { useMemo } from "react";
import { type MRT_ColumnDef } from "mantine-react-table";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";

type CustomersList = {
  id: string;
  customers: string;
  email: string;
  phone: number;
  balance: number;
};

const data: CustomersList[] = [
  {
    id: "1",
    customers: "Nafees",
    email: "nafees@example.com",
    phone: 3001234567,
    balance: 50,
  },

  {
    id: "2",
    customers: "Azeem",
    email: "azeem@example.com",
    phone: 3001234567,
    balance: 40,
  },
  {
    id: "3",
    customers: "Hafeez",
    email: "hafeez@example.com",
    phone: 3001234567,
    balance: 30,
  },
  {
    id: "4",
    customers: "Tariq",
    email: "tariq@example.com",
    phone: 3001234567,
    balance: 20,
  },
];

type CustomersProps = {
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
};

const CustomersList = ({ filterButton, addButton }: CustomersProps) => {
  const router = useRouter();
  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-bill/${id}`);
  };
  const columns = useMemo<MRT_ColumnDef<CustomersList>[]>(
    () => [
      {
        accessorKey: "customers",
        header: "Customers",
        enableSorting: false,
      },
      {
        accessorKey: "email",
        header: "Email",
        enableSorting: false,
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color tw-max-w-[1rem]">
            {row.original.email}
          </p>
        ),
      },
      {
        accessorKey: "phone",
        header: "Phone",

        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color">
            {row.original.phone}
          </p>
        ),
      },
      {
        accessorKey: "balance",
        size: 220,
        header: "Balance",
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
                {AmountFormatter.formatAmount(row.original.balance, "PKR")}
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
            edit={{
              show: true,
              handleEdit: () => handleEdit(row.original.id),
            }}
          />
        ),
      },
    ],
    []
  );

  return (
    <TableTemplate
      title={"Customers"}
      placeholder={"Customer..."}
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

export default CustomersList;
