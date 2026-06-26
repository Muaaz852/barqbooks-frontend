"use client";
import theme from "@/constants/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Select } from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import { FaCaretDown } from "react-icons/fa";
import { IoMdSave } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { useEffect } from "react";
import {
  vendorFormSchema,
  VendorFormSchema,
} from "../../schemas/vendor-schema";
import { useVendorStore } from "@/store/vendorStore";
import {
  useAddVendorQuery,
  useEditVendorQuery,
} from "@/hooks/queries/vendor-queires";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";

type VendorFormProps = {
  mode?: "Create" | "Edit";
};

export const VendorForm = ({ mode = "Create" }: VendorFormProps) => {
  const selectedVendor = useVendorStore((state) => state.selectedVendor);
  const addVendorQuery = useAddVendorQuery();
  const editVendorQuery = useEditVendorQuery();
  const methods = useForm<VendorFormSchema>({
    resolver: zodResolver(vendorFormSchema),
    defaultValues: {
      vendorName: "",
      type: "Regular",
      email: "",
      phone: "",
    },
  });

  const onSubmit = async (data: VendorFormSchema) => {
    if (mode === "Edit" && selectedVendor) {
      try {
        const response = await addVendorQuery.mutateAsync(data);
        if (response?.success) {
          notification({
            message: "Updated Vendor Successfull",
            icon: NotificationType.SUCCESS,
          });
        } else {
          notification({
            message: "Updated Vendor Failed",
            icon: NotificationType.FAILURE,
          });
        }
      } catch (error) {
        notification({
          message:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
          icon: NotificationType.FAILURE,
        });
      }
    } else {
      try {
        const response = await editVendorQuery.mutateAsync(data);
        if (response?.success) {
          methods.reset();
          notification({
            message: "Save Vendor Successfull",
            icon: NotificationType.SUCCESS,
          });
        } else {
          notification({
            message: "Save Vendor Failed",
            icon: NotificationType.FAILURE,
          });
        }
      } catch (error) {
        notification({
          message:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
          icon: NotificationType.FAILURE,
        });
      }
    }
  };

  useEffect(() => {
    if (mode == "Edit") {
      methods.reset({
        vendorName: selectedVendor?.vendorName,
        type: selectedVendor?.type,
        email: selectedVendor?.email,
        phone: selectedVendor?.phone,
      });
    }
  }, [mode, selectedVendor]);
  return (
    <form
      onSubmit={methods.handleSubmit(onSubmit)}
      className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
    >
      <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg">
        <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[20px]">
          {mode === "Edit" ? "Edit" : "Add"} Vendor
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
        <h2 className="tw-text-[18px] tw-font-[600]">Vendor</h2>
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
          <Input.Wrapper
            label="Vendor Name"
            error={methods.formState.errors.vendorName?.message}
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
              name="vendorName"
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
                  placeholder="Select Vendor type..."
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
