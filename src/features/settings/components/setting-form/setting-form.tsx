"use client";
import theme from "@/constants/theme";
import { Button, Input, Select } from "@mantine/core";
import { IoMdSave } from "react-icons/io";
import React from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { FaCaretDown } from "react-icons/fa";
import { ImageUploader } from "../image-uploader/image-uploader";
import { SubscriptionPlan } from "../subscription-plan/subscription-plan";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  settingFormSchema,
  SettingFormSchema,
} from "../../schemas/setting-form-schema";

const SettingForm = () => {
  const methods = useForm<SettingFormSchema>({
    resolver: zodResolver(settingFormSchema),
    defaultValues: {
      name: "",
      email: "",
      number: "",
      location: "",
      currency: "USD",
      bussinessType: "Retail",
      image: undefined,
    },
  });

  const onSubmit = async (data: SettingFormSchema) => {
    console.log(data);
  };
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
      >
        <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg">
          <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[14px] md:tw-text-[20px]">
            Account Setting
          </p>
          <div className="tw-flex">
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
              leftSection={<IoMdSave />}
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
              Save
            </Button>
          </div>
        </section>

        <section className="tw-w-full tw-flex lg:tw-flex-row tw-flex-col tw-gap-[20px]">
          <ImageUploader />
          <div className="lg:tw-w-[75%] tw-flex tw-flex-col tw-gap-[20px]">
            <div className=" tw-bg-barqbooks-white tw-p-[24px] tw-rounded-[12px] tw-flex tw-flex-col tw-gap-[14px] tw-w-full tw-h-full">
              <h2 className="tw-text-[18px] tw-font-[600]">
                Account Information
              </h2>
              <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
                <Input.Wrapper
                  label="Name"
                  error={methods.formState.errors.name?.message}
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
                    name="name"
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
                        placeholder="Name here..."
                      />
                    )}
                  />
                </Input.Wrapper>
                <Input.Wrapper
                  label="Email"
                  error={methods.formState.errors.email?.message}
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
                    name="email"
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
                        placeholder="example@gmail.com"
                      />
                    )}
                  />
                </Input.Wrapper>
              </div>
              <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
                <Input.Wrapper
                  label="Number"
                  error={methods.formState.errors.number?.message}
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
                    name="number"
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
                        placeholder="Number here..."
                      />
                    )}
                  />
                </Input.Wrapper>
                <Input.Wrapper
                  label="Location"
                  error={methods.formState.errors.location?.message}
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
                    name="location"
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
                        placeholder="Location here..."
                      />
                    )}
                  />
                </Input.Wrapper>
              </div>
              <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
                <Input.Wrapper
                  label="Currency"
                  error={methods.formState.errors.currency?.message}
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
                    name="currency"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onChange={field.onChange}
                        data={["USD", "PKR"]}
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
                        placeholder="Select Currency type..."
                      />
                    )}
                  />
                </Input.Wrapper>
                <Input.Wrapper
                  label="Business Type"
                  error={methods.formState.errors.bussinessType?.message}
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
                    name="bussinessType"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onChange={field.onChange}
                        data={["Retail", "Manufacturing"]}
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
                        placeholder="Select Business type..."
                      />
                    )}
                  />
                </Input.Wrapper>
              </div>
            </div>
            <SubscriptionPlan />
          </div>
        </section>
      </form>
    </FormProvider>
  );
};

export default SettingForm;
