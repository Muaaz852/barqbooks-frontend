"use client";
import theme from "@/constants/theme";
import { Badge } from "@mantine/core";
import { useMemo } from "react";
import { type MRT_ColumnDef } from "mantine-react-table";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import { useRouter } from "next/navigation";

type ProductsList = {
  id: string;
  products: string;
  description: string;
  amount: number;
};

const data: ProductsList[] = [
  {
    id: "1",
    products: "Nafees",
    description: "description here",
    amount: 50,
  },

  {
    id: "2",
    products: "Shahbaz",
    description: "description here",
    amount: 40,
  },
  {
    id: "3",
    products: "Hafeez",
    description: "description here",
    amount: 30,
  },
  {
    id: "4",
    products: "Tariq",
    description: "description here",
    amount: 20,
  },
];

type ProductsListProps = {
  addButton?: {
    show?: boolean;
    label?: string;
    path?: string;
  };
  filterButton: {
    show: boolean;
    filterKey: string;
    showAmountRange: boolean;
  };
};

const ProductsList = ({ filterButton, addButton }: ProductsListProps) => {
  const router = useRouter();

  const handleEdit = (id: string) => {
    if (!id) return;
    router.push(`/edit-vendor/${id}`);
  };
  const handleView = (id: string) => {
    if (!id) return;
    router.push(`/vender-detail/${id}`);
  };
  const columns = useMemo<MRT_ColumnDef<ProductsList>[]>(
    () => [
      {
        accessorKey: "products",
        header: "Products",
        enableSorting: false,
      },
      {
        accessorKey: "description",
        header: "Description",
        enableSorting: false,
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color">
            {row.original.description}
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
      title={"Products"}
      placeholder={"Products..."}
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

export default ProductsList;
