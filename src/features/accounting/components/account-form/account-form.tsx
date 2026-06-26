"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Input, Select, Textarea } from "@mantine/core";
import theme from "@/constants/theme";
import { IoMdSave } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { FaCaretDown } from "react-icons/fa";
import {
  accountFormSchema,
  AccountFormSchema,
} from "../../schemas/account-schema";
import { useAccountStore } from "@/store/accountStore";
import {
  useAddAccountQuery,
  useEditAccountQuery,
} from "@/hooks/queries/account-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";

type AccountFormProps = {
  mode?: "Create" | "Edit";
};
const AccountForm = ({ mode = "Create" }: AccountFormProps) => {
  const selectedAccount = useAccountStore((state) => state.selectedAccount);
  const addAccountQuery = useAddAccountQuery();
  const editAccountQuery = useEditAccountQuery();

  const methods = useForm<AccountFormSchema>({
    resolver: zodResolver(accountFormSchema),
    defaultValues: {
      title: "",
      description: "",
      type: "Current",
    },
  });
  const onSubmit = async (data: AccountFormSchema) => {
    if (mode === "Edit" && selectedAccount) {
      try {
        const response = await editAccountQuery.mutateAsync(data);
        if (response.success) {
          notification({
            message: "Edit Account Successfull",
            icon: NotificationType.SUCCESS,
          });
        } else {
          notification({
            message: "Edit Account Failed",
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
        const response = await addAccountQuery.mutateAsync(data);
        if (response?.success) {
          methods.reset();
          notification({
            message: "Save Account Successfull",
            icon: NotificationType.SUCCESS,
          });
        } else {
          notification({
            message: "Save Account Failed",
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
        title: selectedAccount?.title,
        type: selectedAccount?.type,
        description: selectedAccount?.description,
      });
    }
  }, [mode, selectedAccount]);
  return (
    <form
      onSubmit={methods.handleSubmit(onSubmit)}
      className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
    >
      <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg">
        <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[20px]">
          {mode === "Edit" ? "Edit" : "Add"} Account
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

      <section className="tw-bg-barqbooks-white tw-p-[24px] tw-rounded-[12px] tw-flex tw-flex-col tw-gap-[14px] tw-w-full tw-h-full">
        <h2 className="tw-text-[18px] tw-font-[600]">Account Details</h2>
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
          <Input.Wrapper
            label="Account Title"
            error={methods.formState.errors.title?.message}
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
              name="title"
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
                  placeholder="Title here..."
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
                  data={["Current", "Saving"]}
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
                  placeholder="Select Account type..."
                />
              )}
            />
          </Input.Wrapper>
        </div>

        <Input.Wrapper
          label="Description"
          error={methods.formState.errors.description?.message}
          styles={{
            error: {
              paddingTop: 5,
            },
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
            name="description"
            render={({ field }) => (
              <Textarea
                value={field.value}
                onChange={field.onChange}
                size="md"
                styles={{
                  input: {
                    height: 125,
                    border: `1px solid ${theme.secondary.border}`,
                    fontSize: 14,
                    fontWeight: 400,
                  },
                }}
                radius="md"
                placeholder="Type Account Description here..."
              />
            )}
          />
        </Input.Wrapper>
      </section>
    </form>
  );
};

export default AccountForm;
