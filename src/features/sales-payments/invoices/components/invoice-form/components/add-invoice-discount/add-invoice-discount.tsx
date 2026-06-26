"use client";
import theme from "@/constants/theme";
import { Badge, Button, Menu, Modal, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useMemo, useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { type MRT_ColumnDef } from "mantine-react-table";
import { useFormContext } from "react-hook-form";
import TableTemplate from "@/components/shared/table-template/table-template";
import AmountFormatter from "@/utils/amountFormatter";

type Invoice = {
  id: string;
  item: string;
  description: string;
  price: number;
  quantity: number;
  discountType?: string;
  discountPrice?: number;
  discountValue?: number;
};

interface AddInvoiceDiscountProps {
  initialElements: Invoice[];
}

export const AddInvoiceDiscount = ({
  initialElements,
}: AddInvoiceDiscountProps) => {
  const { setValue } = useFormContext();
  const [tableData, setTableData] = useState<Invoice[]>(initialElements);
  const [opened, { open, close }] = useDisclosure(false);

  const handleApply = () => {
    setValue("items", tableData);
    close();
  };

  const handleDiscountChange = (
    id: string,
    field: "discountType" | "discountValue",
    value: "Percentage" | "Fixed" | number
  ) => {
    setTableData((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updatedItem = { ...item };
        if (field === "discountValue") {
          const maxDiscount =
            updatedItem.discountType === "Percentage" ? 100 : updatedItem.price;
          let newDiscountValue = Math.min(Number(value), maxDiscount);
          newDiscountValue = Math.max(0, newDiscountValue);
          updatedItem.discountValue = newDiscountValue;
          updatedItem.discountPrice =
            updatedItem.discountType === "Percentage"
              ? updatedItem.price - (updatedItem.price * newDiscountValue) / 100
              : updatedItem.price - newDiscountValue;
        } else {
          updatedItem.discountType = value as "Percentage" | "Fixed";
          updatedItem.discountValue = 0;
        }
        return updatedItem;
      })
    );
  };

  const columns = useMemo<MRT_ColumnDef<Invoice>[]>(
    () => [
      {
        accessorKey: "item",
        header: "Name",
      },
      {
        accessorKey: "price",
        header: "Price",
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color">
            {AmountFormatter.formatAmount(row.original.price, "PKR")}
          </p>
        ),
      },
      {
        accessorKey: "quantity",
        header: "Quantity",
        size: 50,
        Cell: ({ row }) => (
          <p className="tw-text-sm tw-font-medium tw-text-barqbooks-secondary-color tw-max-w-[1rem]">
            {row.original.quantity}
          </p>
        ),
      },
      {
        accessorKey: "discountType",
        header: "Discount Type",
        Cell: ({ row }) => (
          <div
            className={`tw-rounded-md tw-p-[6px] ${
              row.original.discountType === "Percentage"
                ? "tw-bg-barqbooks-success-light tw-text-barqbooks-success tw-w-[7rem]"
                : "tw-bg-barqbooks-warning-lightGold tw-text-barqbooks-warning-gold tw-w-[4.4rem]"
            } `}
          >
            <Menu shadow="md" radius={12}>
              <Menu.Target>
                <div className="tw-flex tw-items-center tw-gap-1 tw-cursor-pointer ">
                  <span>{row.original.discountType}</span>
                  <FaCaretDown className="tw-text-barqbooks-secondary-lightDark" />
                </div>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item
                  onClick={() =>
                    handleDiscountChange(
                      row.original.id,
                      "discountType",
                      "Percentage"
                    )
                  }
                >
                  Percentage
                </Menu.Item>
                <Menu.Item
                  onClick={() =>
                    handleDiscountChange(
                      row.original.id,
                      "discountType",
                      "Fixed"
                    )
                  }
                >
                  Fixed
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>
        ),
      },
      {
        accessorKey: "discountPrice",
        header: "Discount Value",
        Cell: ({ row }) => (
          <TextInput
            styles={{
              input: {
                border: `1px solid ${theme.secondary.default}`,
                borderRadius: "8px",
              },
            }}
            min={0}
            type="number"
            value={row.original.discountValue}
            onChange={(e) =>
              handleDiscountChange(
                row.original.id,
                "discountValue",
                Number(e.target.value)
              )
            }
            className="tw-w-24"
            rightSection={
              <span className="tw-pr-2">
                {row.original.discountType === "Percentage"
                  ? "%"
                  : AmountFormatter.formatAmount(
                      Number(row.original.discountType || 0),
                      "PKR"
                    )}
              </span>
            }
          />
        ),
      },

      {
        accessorKey: "amount",
        size: 220,
        header: "Amount",
        Cell: ({ cell }) => {
          const { price, quantity, discountValue, discountType } =
            cell.row.original;
          const totalPrice = quantity > 0 ? price * quantity : price;
          let discountTotal = 0;

          if (discountType === "Fixed" && discountValue) {
            discountTotal = discountValue * quantity;
          } else if (discountType === "Percentage" && discountValue) {
            discountTotal = ((discountValue || 0) / 100) * totalPrice;
          }
          const finalAmount = totalPrice - discountTotal;
          return (
            <div className="tw-flex tw-items-center tw-gap-[8px]">
              <span className="tw-line-through tw-text-[12px] tw-text-barqbooks-secondary-color">
                {AmountFormatter.formatAmount(totalPrice, "PKR")}
              </span>
              <Badge
                color={theme.warning.default}
                bg={theme.warning.light}
                variant="light"
                radius="md"
                size="lg"
                className="tw-font-medium tw-text-sm tw-px-3 tw-py-1"
              >
                {AmountFormatter.formatAmount(finalAmount, "PKR")}
              </Badge>
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <>
      {opened && (
        <Modal
          radius={"md"}
          opened={opened}
          onClose={close}
          size={"90%"}
          styles={{
            title: {
              fontSize: 16,
              fontWeight: 600,
            },
            root: {
              borderRadius: 8,
              padding: 24,
            },
            inner: {
              padding: 24,
            },
          }}
          title="Item Discount"
          centered
        >
          <div className=" tw-flex tw-flex-col tw-gap-[14px]">
            <TableTemplate
              searchInput={{
                show: false,
              }}
              data={tableData}
              columns={columns}
            />
            <div className="tw-flex tw-justify-end">
              <Button
                variant="default"
                radius={8}
                onClick={close}
                styles={{
                  root: {
                    backgroundColor: theme.secondary.extraLight,
                    color: theme.primary.default,
                    fontSize: 14,
                    fontWeight: 500,
                    padding: "10px 14px 10px 10px",
                    border: "none",
                  },
                }}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="default"
                radius={8}
                styles={{
                  root: {
                    backgroundColor: theme.primary.default,
                    color: theme.white.default,
                    fontSize: 14,
                    fontWeight: 500,
                    padding: "10px 14px 10px 10px",
                    marginLeft: "0.7rem",
                    border: "none",
                  },
                }}
                onClick={handleApply}
              >
                Apply
              </Button>
            </div>
          </div>
        </Modal>
      )}
      <Button
        onClick={() => {
          setTableData(initialElements);
          open();
        }}
        variant="default"
        leftSection={
          <FaPlus className="tw-relative tw-left-1" width={20} height={20} />
        }
        styles={{
          root: {
            backgroundColor: theme.secondary.extraLight,
            color: theme.primary.default,
            fontSize: 14,
            fontWeight: 500,
            padding: "10px 14px 10px 10px",
            border: "none",
            width: "100%",
          },
        }}
      >
        Add Discount
      </Button>
    </>
  );
};
