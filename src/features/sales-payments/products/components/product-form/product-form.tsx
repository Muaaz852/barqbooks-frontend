"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  productFormSchema,
  ProductFormSchema,
} from "../../schemas/product-schema";
import { useProductStore } from "@/store/productStore";
import { Button, Input, Textarea } from "@mantine/core";
import theme from "@/constants/theme";
import { IoMdSave } from "react-icons/io";
import { CiEdit } from "react-icons/ci";

type ProductFormProps = {
  mode?: "Create" | "Edit";
};
const ProductForm = ({ mode = "Create" }: ProductFormProps) => {
  const selectedProduct = useProductStore((state) => state.selectedProduct);

  const methods = useForm<ProductFormSchema>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const onSubmit = (data: ProductFormSchema) => {
    if (mode === "Edit" && selectedProduct) {
      console.log("Update Product:", data);
    } else {
      console.log("Save Product:", data);
    }
  };

  useEffect(() => {
    if (mode == "Edit") {
      methods.reset({
        title: selectedProduct?.title,
        price: selectedProduct?.price,
        description: selectedProduct?.description,
      });
    }
  }, [mode, selectedProduct]);
  return (
    <form
      onSubmit={methods.handleSubmit(onSubmit)}
      className="tw-flex tw-flex-col tw-w-full tw-gap-[20px]"
    >
      <section className="tw-flex tw-justify-between tw-items-center tw-bg-barqbooks-white tw-p-4 tw-rounded-t-lg">
        <p className="tw-font-semibold tw-text-barqbooks-secondary-extraDark tw-text-[20px]">
          {mode === "Edit" ? "Edit" : "Add"} Product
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
        <h2 className="tw-text-[18px] tw-font-[600]">Product Details</h2>
        <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-[14px] tw-w-full">
          <Input.Wrapper
            label="Title"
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
            label="Price"
            error={methods.formState.errors.price?.message}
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
              name="price"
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
                  placeholder="50.00 PKR"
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
                placeholder="Type Product Description here..."
              />
            )}
          />
        </Input.Wrapper>
      </section>
    </form>
  );
};

export default ProductForm;
