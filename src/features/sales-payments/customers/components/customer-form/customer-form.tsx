"use client";
import theme from "@/constants/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Select } from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import { FaCaretDown } from "react-icons/fa";
import { IoMdSave } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import {
  customerFormSchema,
  CustomerFormSchema,
} from "@/features/sales-payments/customers/schemas/customer-schema";
import { useEffect } from "react";
import { useCustomerStore } from "@/store/customerStore";

type CustomerFormProps = {
  mode?: "Create" | "Edit";
};

export const CustomerForm = ({ mode = "Create" }: CustomerFormProps) => {
  const selectedCustomer = useCustomerStore((state) => state.selectedCustomer);

  const methods = useForm<CustomerFormSchema>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: {
      customerName: "",
      type: "Regular",
      email: "",
      phone: "",
    },
  });

  const onSubmit = (data: CustomerFormSchema) => {
    if (mode === "Edit" && selectedCustomer) {
      console.log("Update Customer:", data);
    } else {
      console.log("Save Customer:", data);
    }
  };

  useEffect(() => {
    if (mode == "Edit") {
      methods.reset({
        customerName: selectedCustomer?.customerName,
        type: selectedCustomer?.type,
        email: selectedCustomer?.email,
        phone: selectedCustomer?.phone,
      });
    }
  }, [mode, selectedCustomer]);
  return (
    <form
      onSubmit={methods.handleSubmit(onSubmit)}
      className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
    >
      <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg">
        <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[20px]">
          {mode === "Edit" ? "Edit" : "Add"} Customer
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
                padding: "10px 14px",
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
              mode === "Edit" ? (
                <CiEdit className="tw-relative " />
              ) : (
                <IoMdSave />
              )
            }
            styles={{
              root: {
                backgroundColor: theme.primary.default,
                color: theme.white.default,
                fontSize: 14,
                fontWeight: 500,
                padding: "10px 14px",
                marginLeft: "0.7rem",
                border: "none",
              },
            }}
          >
            {mode === "Edit" ? "Edit" : "Save"}
          </Button>
        </div>
      </section>

      <section className="tw-bg-barqbooks-white tw-p-[24px] tw-rounded-[12px] tw-flex tw-flex-col tw-gap-[14px] tw-w-full">
        <h2 className="tw-text-[18px] tw-font-[600]">Customer</h2>
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
          <Input.Wrapper
            label="Customer Name"
            error={methods.formState.errors.customerName?.message}
            styles={{
              root: {
                width: "100%",
              },
              label: {
                color: theme.secondary.color,
                fontSize: 14,
                fontWeight: 500,
              },
            }}
          >
            <Controller
              control={methods.control}
              name="customerName"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={field.onChange}
                  size="md"
                  styles={{
                    input: {
                      border: `1px solid ${theme.secondary.border}`,
                      fontSize: 14,
                      fontWeight: 400,
                    },
                  }}
                  radius="md"
                  placeholder="Type name here..."
                />
              )}
            />
          </Input.Wrapper>

          <Input.Wrapper
            label="Type"
            error={methods.formState.errors.type?.message}
            styles={{
              root: {
                width: "100%",
              },
              label: {
                color: theme.secondary.color,
                fontSize: 14,
                fontWeight: 500,
              },
            }}
          >
            <Controller
              control={methods.control}
              name="type"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onChange={field.onChange}
                  data={["Contract", "Regular"]}
                  size="md"
                  styles={{
                    input: {
                      border: `1px solid ${theme.secondary.border}`,
                      fontSize: 14,
                      fontWeight: 400,
                    },
                  }}
                  rightSection={
                    <FaCaretDown className="tw-text-barqbooks-secondary-dark" />
                  }
                  radius="md"
                  placeholder="Select customer type..."
                />
              )}
            />
          </Input.Wrapper>
        </div>
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
          <Input.Wrapper
            label="Email"
            error={methods.formState.errors.email?.message}
            styles={{
              root: {
                width: "100%",
                fontSize: 14,
                fontWeight: 400,
              },
              label: {
                color: theme.secondary.color,
                fontSize: 14,
                fontWeight: 500,
              },
            }}
          >
            <Controller
              control={methods.control}
              name="email"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={field.onChange}
                  size="md"
                  styles={{
                    input: {
                      border: `1px solid ${theme.secondary.border}`,
                    },
                  }}
                  radius="md"
                  placeholder="example@gmail.com"
                />
              )}
            />
          </Input.Wrapper>

          <Input.Wrapper
            label="Phone"
            error={methods.formState.errors.phone?.message}
            styles={{
              root: {
                width: "100%",
              },
              label: {
                color: theme.secondary.color,
                fontSize: 14,
                fontWeight: 500,
              },
            }}
          >
            <Controller
              control={methods.control}
              name="phone"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={field.onChange}
                  size="md"
                  styles={{
                    input: {
                      border: `1px solid ${theme.secondary.border}`,
                      fontSize: 14,
                      fontWeight: 400,
                    },
                  }}
                  radius="md"
                  placeholder="Phone number..."
                />
              )}
            />
          </Input.Wrapper>
        </div>
      </section>
    </form>
  );
};
