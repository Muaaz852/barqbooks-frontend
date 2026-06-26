"use client";
import theme from "@/constants/theme";
import { Badge } from "@mantine/core";
import { useMemo } from "react";
import { type MRT_ColumnDef } from "mantine-react-table";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";

type VendorsList = {
  id: string;
  vendor: string;
  email: string;
  phone: number;
  type: string;
  balance: number;
};

const data: VendorsList[] = [
  {
    id: "1",
    vendor: "Nafees",
    email: "nafees@example.com",
    phone: 3001234567,
    type: "Regular",
    balance: 50,
  },

  {
    id: "2",
    vendor: "Azeem",
    email: "azeem@example.com",
    phone: 3001234567,
    type: "Regular",
    balance: 40,
  },
  {
    id: "3",
    vendor: "Hafeez",
    email: "hafeez@example.com",
    phone: 3001234567,
    type: "Contractor",
    balance: 30,
  },
  {
    id: "4",
    vendor: "Tariq",
    email: "tariq@example.com",
    phone: 3001234567,
    type: "Regular",
    balance: 20,
  },
];

type VendorsProps = {
  addButton?: {
    show?: boolean;
    label?: string;
    path?: string;
  };
  filterButton: {
    show: boolean;
    filterKey: string;
    showAmountRange?: boolean;
  };
};

const VendorsList = ({ filterButton, addButton }: VendorsProps) => {
  const router = useRouter();

  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-vendor/${id}`);
  };
  const handleView = (id: string) => {
    if (!id) return;
    router.push(`/vender-detail/${id}`);
  };
  const columns = useMemo<MRT_ColumnDef<VendorsList>[]>(
    () => [
      {
        accessorKey: "vendor",
        header: "Vendor",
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
        accessorKey: "type",
        header: "Type",
        Cell: ({ row }) => (
          <p
            className={`tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color tw-p-1 tw-rounded-[8px] ${
              row.original.type === "Regular"
                ? "tw-bg-barqbooks-secondary-softGray  tw-w-[4rem]"
                : "tw-bg-barqbooks-secondary-border  tw-w-[5rem]"
            }`}
          >
            {row.original.type}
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
      title={"Vendors"}
      placeholder={"Vendor..."}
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

export default VendorsList;
