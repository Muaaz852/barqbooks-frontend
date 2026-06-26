"use client";
import { useDisclosure } from "@mantine/hooks";
import {
  Modal,
  Button,
  Checkbox,
  NumberInput,
  Select,
  SelectProps,
} from "@mantine/core";
import { FaPlus } from "react-icons/fa6";
import theme from "@/constants/theme";
import { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { IoMdSave } from "react-icons/io";
import { useFormContext } from "react-hook-form";
import AmountFormatter from "@/utils/amountFormatter";
import { notification } from "@/components/notification/notification";
import { CreateItemSchema } from "@/features/sales-payments/invoices/schemas/invoice-schema";
import { CreateInvoiceItem } from "../create-invoice-item/create-invoice-item";

const initialElements = [
  {
    id: "1",
    item: "Laptop",
    description: "Fast SSD laptop",
    price: 1200,
    quantity: 2,
    discountType: "Fixed",
    discountValue: 1000,
  },
  {
    id: "2",
    item: "Smartphone",
    description: "5G OLED phone",
    price: 800,
    quantity: 1,
    discountType: "Fixed",
    discountValue: 50,
  },
  {
    id: "3",
    item: "Headphones",
    description: "Noise-canceling",
    price: 200,
    quantity: 3,
    discountType: "Percentage",
    discountValue: 10,
  },
  {
    id: "4",
    item: "Monitor",
    description: "27-inch 4K HDR",
    price: 300,
    quantity: 1,
    discountType: "Fixed",
    discountValue: 30,
  },
  {
    id: "5",
    item: "Keyboard",
    description: "RGB mechanical",
    price: 100,
    quantity: 2,
    discountType: "Percentage",
    discountValue: 10,
  },
];

export const AddInvoiceItem = () => {
  const { setValue, getValues } = useFormContext();
  const [itemsState, setItemsState] = useState<CreateItemSchema[]>([]);
  const [opened, { open, close }] = useDisclosure(false);
  const [showAddNewItem, setShowAddNewItems] = useState(false);

  const renderSelectOption: SelectProps["renderOption"] = ({ option }) => (
    <div className="flex justify-between p-2 border-b">
      <span className="font-medium">{option.label}</span>
    </div>
  );

  const handleSelectChange = (value: string | null) => {
    if (!value) return;
    const newItem = JSON.parse(value);
    const existingIndex = itemsState?.findIndex(
      (item: CreateItemSchema) => item.id === newItem.id
    );

    if (existingIndex === -1) {
      setItemsState((prev) => [...prev, newItem]);
    }
  };

  const handleAddItem = () => {
    setValue("items", itemsState);
    close();
  };

  // update Quantity
  const handleQuantity = (value: number | null, id: string) => {
    if (value === null || !id) return;
    if (value <= 0) {
      notification({
        message: "Quantity cannot be negative or zero.",
        position: "bottom-right",
      });
    }
    setItemsState((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: value } : item))
    );
  };

  const handleNewItem = (data: CreateItemSchema) => {
    setItemsState((prev) => [...prev, data]);
  };

  useEffect(() => {
    setItemsState(getValues("items"));
  }, [opened]);
  return (
    <>
      {opened && (
        <Modal
          radius={"md"}
          opened={opened}
          onClose={() => {
            close();
            setShowAddNewItems(false);
          }}
          size={"lg"}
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
          title="Item Details"
          centered
        >
          {!showAddNewItem ? (
            // Item Details
            <div className="tw-flex tw-flex-col tw-gap-[14px]">
              <Select
                size="md"
                radius={"md"}
                placeholder="Select items"
                data={initialElements.map((item) => ({
                  value: JSON.stringify(item),
                  label: `${item.item} - Price: (${item.price})`,
                }))}
                onChange={handleSelectChange}
                clearable
                renderOption={renderSelectOption}
                leftSection={<IoIosSearch width={30} height={30} />}
                nothingFoundMessage="No found item"
                limit={5}
                searchable
                styles={{
                  input: {
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.secondary.dark,
                    border: `1px solid ${theme.secondary.border}`,
                  },
                }}
              />
              <div
                className="tw-flex tw-flex-col tw-border tw-border-barqbooks-secondary-border
          tw-rounded-[8px] tw-overflow-hidden"
              >
                {itemsState.map((element: CreateItemSchema, index: number) => (
                  <div
                    key={element.id}
                    className={`tw-flex tw-justify-between tw-items-center tw-py-[4px] tw-pr-[8px] tw-pl-[16px] tw-w-[100%] 
        ${
          index !== itemsState.length - 1
            ? "tw-border-b tw-border-barqbooks-secondary-border"
            : ""
        }`}
                  >
                    <div className="tw-flex tw-items-center tw-h-full tw-gap-[8px] tw-w-[30%]">
                      <Checkbox
                        styles={{
                          root: {
                            borderRadius: "50%",
                          },
                        }}
                        color="#0F766E"
                        radius="lg"
                        aria-label="Select row"
                        checked={itemsState.some((item: CreateItemSchema) =>
                          element?.id.includes(item?.id)
                        )}
                        onChange={() =>
                          setItemsState((prev) =>
                            prev.filter((item) => item.id !== element.id)
                          )
                        }
                      />
                      <span className="tw-text-barqbooks-secondary-dark tw-text-[14px]">
                        {element.item}
                      </span>
                    </div>
                    <div className="tw-text-barqbooks-secondary-dark tw-text-[12px] tw-w-[30%]">
                      {AmountFormatter.formatAmount(element.price, "PKR")}
                    </div>
                    <div
                      className={`tw-flex tw-items-center tw-py-[2px] tw-m-[1px] tw-px-[8px] tw-rounded-[8px] tw-justify-end tw-gap-[8px] tw-border-[.5px] 
                      ${
                        element.quantity <= 0
                          ? "tw-border-1 tw-border-barqbooks-danger-dark"
                          : "tw-border-barqbooks-secondary"
                      }`}
                    >
                      <span className="tw-text-barqbooks-secondary-dark tw-text-[14px]">
                        Quantity
                      </span>
                      <NumberInput
                        styles={{
                          input: {
                            border: "none",
                            width: 60,
                            height: 24,
                          },
                        }}
                        value={element.quantity}
                        size="sm"
                        min={1}
                        variant="default"
                        onChange={(value) =>
                          handleQuantity(Number(value), element.id)
                        }
                      />
                    </div>
                  </div>
                ))}
                <Button
                  onClick={() => setShowAddNewItems(true)}
                  variant="default"
                  leftSection={
                    <FaPlus
                      className="tw-relative tw-left-1"
                      width={20}
                      height={20}
                    />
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
                  New Item
                </Button>
              </div>
              <div className="tw-flex tw-justify-end">
                <Button
                  onClick={() => {
                    close();
                  }}
                  variant="default"
                  radius={8}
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
                  onClick={handleAddItem}
                  variant="default"
                  radius={8}
                  leftSection={<IoMdSave className="tw-relative tw-left-1" />}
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
                >
                  Add Item
                </Button>
              </div>
            </div>
          ) : (
            // Add New Item
            <CreateInvoiceItem
              setShowAddNewItems={setShowAddNewItems}
              handleNewItem={handleNewItem}
            />
          )}
        </Modal>
      )}

      <Button
        onClick={open}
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
        Add Item
      </Button>
    </>
  );
};
