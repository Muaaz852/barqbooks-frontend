"use client";
import React, { useEffect } from "react";
import { Button, Input, Select } from "@mantine/core";
import theme from "@/constants/theme";
import { IoMdSave } from "react-icons/io";
import { FaCaretDown } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import { DatePickerInput } from "@mantine/dates";
import { BsCalendarDateFill } from "react-icons/bs";
import { MRT_ColumnDef } from "mantine-react-table";
import { Badge } from "@mantine/core";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  InvoiceFormSchema,
  schema,
} from "@/features/sales-payments/invoices/schemas/invoice-schema";
import { AddInvoiceItem } from "./components/add-invoice-item/add-invoice-item";
import { AddInvoiceDiscount } from "./components/add-invoice-discount/add-invoice-discount";
import AmountFormatter from "@/utils/amountFormatter";
import { TableMenu } from "@/components/shared/table-template/table-menu/table-menu";
import TableTemplate from "@/components/shared/table-template/table-template";
import { useInvoiceStore } from "@/store/invoiceStore";

type Invoice = {
  id: string;
  item: string;
  description: string;
  price: number;
  quantity: number;
  discountType?: string;
  amount: number;
  discountValue?: number;
};

type InvoiceFormProps = {
  mode?: "Create" | "Edit";
};

const InvoiceForm = ({ mode }: InvoiceFormProps) => {
  const selectedInvoice = useInvoiceStore((state) => state.selectedInvoice);

  const methods = useForm<InvoiceFormSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      customer: "",
      title: "",
      date: undefined,
      dueDate: undefined,
      items: [],
    },
  });

  const subTotal = methods
    .getValues("items")
    .reduce((total, item) => {
      const totalPrice =
        item.quantity > 0 ? item.price * item.quantity : item.price;
      let discountTotal = 0;

      if (item.discountType === "Fixed" && item.discountValue) {
        discountTotal = item.discountValue * item.quantity;
      } else if (item.discountType === "Percentage" && item.discountValue) {
        discountTotal = ((item.discountValue || 0) / 100) * totalPrice;
      }
      const finalAmount = totalPrice - discountTotal;
      return total + finalAmount;
    }, 0)
    .toFixed(2);
  const { remove } = useFieldArray({
    control: methods.control,
    name: "items",
  });

  const handleDelete = (id: string) => {
    if (!id) return;
    const itemIndex = methods
      .getValues("items")
      .findIndex((item) => item.id === id);
    if (itemIndex !== -1) {
      remove(itemIndex);
    }
  };

  const invoiceColumns: MRT_ColumnDef<Invoice>[] = [
    {
      accessorFn: (row) => row.item,
      header: "item",
      Cell: ({ cell }) => (
        <div className="tw-flex tw-flex-col tw-font-[500] tw-text-[14px]">
          <span className="tw-text-barqbooks-secondary-color">
            {cell.getValue<string>()}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      Cell: ({ cell }) => (
        <span className="tw-text-barqbooks-secondary-color">
          {cell.getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "price",
      size: 120,
      header: "Price",
      Cell: ({ cell }) => (
        <span className="tw-text-barqbooks-secondary-color">
          {AmountFormatter.formatAmount(cell.row.original.price, "PKR")}
        </span>
      ),
    },
    {
      accessorKey: "quantity",
      size: 120,
      header: "Quantity",
      Cell: ({ cell }) => (
        <span className="tw-text-barqbooks-secondary-color">
          {cell.getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "discountType",
      size: 150,
      header: "Discount Type",
      Cell: ({ cell }) => {
        const { discountType } = cell.row.original;
        return (
          <Badge
            color={
              discountType === "Fixed"
                ? theme.warning.gold
                : theme.success.default
            }
            bg={
              discountType === "Fixed"
                ? theme.warning.lightGold
                : theme.success.light
            }
            variant="light"
            radius="md"
            size="lg"
            className="tw-font-medium tw-text-sm tw-px-3 tw-py-1"
          >
            {discountType}
          </Badge>
        );
      },
    },
    {
      accessorKey: "discountValue",
      size: 150,
      header: "Discount Value",
      Cell: ({ cell }) => {
        const { discountValue, discountType } = cell.row.original;
        return (
          <span className="tw-text-barqbooks-secondary-color">
            {discountType === "Fixed"
              ? `${AmountFormatter.formatAmount(Number(discountValue), "PKR")}`
              : `${discountValue} %`}
          </span>
        );
      },
    },
    {
      accessorKey: "amount",
      size: 230,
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

    {
      accessorKey: "actions",
      enableSorting: false,
      header: "Actions",
      size: 70,
      Cell: ({ row }) => (
        <TableMenu
          deleteItem={{
            show: true,
            handleDelete: () => handleDelete(row.original?.id),
          }}
        />
      ),
    },
  ];

  const onSubmit = (data: InvoiceFormSchema) => {
    if (mode == "Edit") {
      console.log("Updated Invoice:", data);
    } else {
      console.log("New Invoice Created:", data);
    }
  };
  const invoiceDatas = methods.getValues("items");

  useEffect(() => {
    if (mode == "Edit") {
      methods.reset({
        customer: selectedInvoice?.customer,
        title: selectedInvoice?.title,
        date: selectedInvoice?.date,
        dueDate: selectedInvoice?.dueDate,
        items: selectedInvoice?.items,
      });
    }
  }, [mode, selectedInvoice]);

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
      >
        <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg ">
          <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[20px]">
            {mode == "Edit" ? "Edit" : "Add"} Invoice
          </p>
          <div>
            <Button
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
              type="submit"
              variant="default"
              radius={8}
              leftSection={
                mode == "Edit" ? (
                  <CiEdit className="tw-relative " />
                ) : (
                  <IoMdSave className="tw-relative tw-left-1" />
                )
              }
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
              {mode == "Edit" ? "Edit" : "Save"}
            </Button>
          </div>
        </section>
        <div className="tw-flex tw-gap-[20px] md:tw-flex-col lg:tw-flex-row tw-w-full lg:tw-h-[155px]">
          <div className=" tw-bg-barqbooks-white tw-flex tw-flex-col tw-gap-[14px] tw-p-[24px] tw-rounded-lg lg:tw-w-[25%] tw-h-[155px]">
            <p className="tw-text-[18px] tw-font-semibold tw-text-barqbooks-secondary-gunMetal">
              Customer
            </p>
            <div className="tw-flex tw-flex-col tw-gap-0 tw-h-[155px]">
              <Controller
                name="customer"
                control={methods.control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onChange={field.onChange}
                    styles={{
                      input: {
                        border: `1px solid ${theme.secondary.border}`,
                      },
                      label: {
                        fontSize: 14,
                        fontWeight: 500,
                        color: theme.secondary.color,
                      },
                    }}
                    label="Customer Name"
                    radius="md"
                    searchable
                    placeholder="Type name here..."
                    data={["Nafees", "Azeem", "Tariq", "Zaid"]}
                    rightSection={<FaCaretDown />}
                  />
                )}
              />
              <p className="tw-text-barqbooks-danger tw-text-[12px] tw-h-[10px]">
                {methods.formState.errors.customer &&
                  methods.formState.errors.customer.message}
              </p>
            </div>
          </div>

          <div className=" tw-flex tw-flex-col tw-gap-[14px] tw-bg-barqbooks-white tw-p-[24px] tw-rounded-lg lg:tw-w-[75%] ">
            <p className="tw-text-[18px] tw-font-semibold tw-text-barqbooks-secondary-gunMetal">
              Invoice # 001
            </p>

            <div className="tw-flex tw-justify-between tw-gap-4">
              <div className="tw-w-full tw-flex tw-flex-col tw-justify-end">
                <p className="tw-text-[14px] tw-font-medium tw-text-barqbooks-secondary-color">
                  Title
                </p>
                <Controller
                  name="title"
                  control={methods.control}
                  render={({ field }) => (
                    <Input
                      styles={{
                        input: {
                          border: `1px solid ${theme.secondary.border}`,
                          width: "100%",
                        },
                      }}
                      value={field.value}
                      onChange={field.onChange}
                      radius="md"
                      placeholder="Title here..."
                    />
                  )}
                />
                <p className="tw-text-barqbooks-danger tw-text-[12px] tw-h-[10px]">
                  {methods.formState.errors.title &&
                    methods.formState.errors.title.message}
                </p>
              </div>
              <div className="tw-w-full">
                <Controller
                  name="date"
                  control={methods.control}
                  render={({ field }) => (
                    <DatePickerInput
                      styles={{
                        root: {
                          width: "100%",
                        },
                        input: {
                          border: `1px solid ${theme.secondary.border}`,
                        },
                        label: {
                          fontSize: 14,
                          fontWeight: 500,
                          color: theme.secondary.color,
                        },
                      }}
                      radius="md"
                      label="Date"
                      placeholder="Pick date"
                      value={field.value}
                      onChange={field.onChange}
                      rightSection={
                        <BsCalendarDateFill
                          width={40}
                          height={40}
                          className="tw-text-barqbooks-secondary-dark"
                        />
                      }
                    />
                  )}
                />

                <p className="tw-text-barqbooks-danger tw-text-[12px] tw-h-[10px]">
                  {methods.formState.errors.date &&
                    methods.formState.errors.date.message}
                </p>
              </div>
              <div className="tw-w-full">
                <Controller
                  name="dueDate"
                  control={methods.control}
                  render={({ field }) => (
                    <DatePickerInput
                      styles={{
                        root: {
                          width: "100%",
                        },
                        input: {
                          border: `1px solid ${theme.secondary.border}`,
                        },
                        label: {
                          fontSize: 14,
                          fontWeight: 500,
                          color: theme.secondary.color,
                        },
                      }}
                      radius="md"
                      label="Due Date"
                      placeholder="Pick date"
                      value={field.value}
                      onChange={field.onChange}
                      rightSection={
                        <BsCalendarDateFill
                          className="tw-text-barqbooks-secondary-dark"
                          width={40}
                          height={40}
                        />
                      }
                    />
                  )}
                />
                <p className="tw-text-barqbooks-danger tw-text-[12px] tw-h-[10px]">
                  {methods.formState.errors.dueDate &&
                    methods.formState.errors.dueDate.message}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="tw-flex tw-flex-col">
          <TableTemplate
            data={invoiceDatas}
            columns={invoiceColumns}
            title={"Add Items"}
            placeholder={"Items..."}
            seeAllButton={{ show: true, path: "/invoices" }}
            pagination={{
              show: false,
              pageSize: 7,
              totalData: 100,
            }}
            searchInput={{
              alignSearchInput: "RIGHT",
              show: true,
            }}
            columnOrder={[
              "item",
              "description",
              "price",
              "quantity",
              "discountType",
              "discountValue",
              "amount",
              "actions",
            ]}
          />
          <AddInvoiceItem />

          <div className="tw-flex tw-justify-end tw-bg-barqbooks-white tw-p-[14px] tw-rounded-b-[8px]">
            <div className="tw-flex tw-flex-col tw-gap-[14px] tw-w-[33%]">
              <div className="tw-flex tw-justify-between">
                <p className="tw-text-[14px] tw-font-medium tw-text-barqbooks-secondary-color">
                  Sub Total
                </p>
                <p className="tw-text-[14px] tw-font-medium tw-text-barqbooks-secondary-color">
                  {AmountFormatter.formatAmount(Number(subTotal), "PKR")}
                </p>
              </div>
              <AddInvoiceDiscount initialElements={invoiceDatas} />
              <div className="tw-border-t tw-text-barqbooks-secondary-border"></div>
              <div className="tw-flex tw-justify-between ">
                <p className="tw-text-[14px] tw-font-medium tw-text-barqbooks-secondary-extraDark">
                  Invoice Total
                </p>
                <p className="tw-text-[14px] tw-font-medium tw-text-barqbooks-secondary-extraDark">
                  PRK 0.00
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default InvoiceForm;
