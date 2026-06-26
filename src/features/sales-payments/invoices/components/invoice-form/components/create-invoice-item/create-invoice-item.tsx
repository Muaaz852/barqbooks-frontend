import theme from "@/constants/theme";
import {
  createItemSchema,
  CreateItemSchema,
} from "@/features/sales-payments/invoices/schemas/invoice-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, NumberInput } from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import { IoMdSave } from "react-icons/io";

interface CreateInvoiceItemProps {
  setShowAddNewItems: (value: boolean) => void;
  handleNewItem: (data: CreateItemSchema) => void;
}

export const CreateInvoiceItem = ({
  setShowAddNewItems,
  handleNewItem,
}: CreateInvoiceItemProps) => {
  const methods = useForm<CreateItemSchema>({
    resolver: zodResolver(createItemSchema),
  });

  const onsubmit = (data: CreateItemSchema) => {
    handleNewItem(data);
    setShowAddNewItems(false);
    methods.reset({
      item: "",
      description: "",
      price: undefined,
      quantity: undefined,
    });
  };

  return (
    <form className="tw-p-[10px] tw-flex tw-flex-col tw-gap-[14px] tw-bg-barqbooks-secondary-extraLight tw-rounded-[8px] tw-mt-[14px]">
      <Input.Wrapper
        label="Title"
        error={methods.formState.errors.item?.message}
        styles={{
          label: {
            color: theme.secondary.color,
            fontSize: 14,
            fontWeight: 500,
          },
        }}
      >
        <Controller
          control={methods.control}
          name="item"
          render={({ field: { onChange, value } }) => (
            <Input
              onChange={onChange}
              value={value}
              size="md"
              styles={{
                input: {
                  border: `1px solid ${theme.secondary.border}`,
                },
              }}
              radius={"md"}
              placeholder="Title here..."
            />
          )}
        />
      </Input.Wrapper>

      <Input.Wrapper
        label="Description"
        error={methods.formState.errors.description?.message}
        styles={{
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
          render={({ field: { onChange, value } }) => (
            <Input
              size="md"
              onChange={onChange}
              value={value}
              styles={{
                input: {
                  border: `1px solid ${theme.secondary.border}`,
                },
              }}
              radius={"md"}
              placeholder="Description here..."
            />
          )}
        />
      </Input.Wrapper>
      <Input.Wrapper
        label="Price"
        error={methods.formState.errors.price?.message}
        styles={{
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
          render={({ field: { onChange, value } }) => (
            <Input
              onChange={onChange}
              value={value}
              size="md"
              styles={{
                input: {
                  border: `1px solid ${theme.secondary.border}`,
                },
              }}
              radius={"md"}
              placeholder="Price here..."
            />
          )}
        />
      </Input.Wrapper>
      <Input.Wrapper
        label="Quantity"
        error={methods.formState.errors.quantity?.message}
        styles={{
          label: {
            color: theme.secondary.color,
            fontSize: 14,
            fontWeight: 500,
          },
        }}
      >
        <Controller
          name="quantity"
          control={methods.control}
          render={({ field: { onChange, value } }) => (
            <NumberInput
              size="md"
              styles={{
                input: {
                  border: `1px solid ${theme.secondary.border}`,
                },
              }}
              min={1}
              value={value}
              onChange={onChange}
              radius={"md"}
              placeholder="Price here..."
            />
          )}
        />
      </Input.Wrapper>
      <div className="tw-flex tw-justify-end">
        <Button
          onClick={() => setShowAddNewItems(false)}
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
          onClick={methods.handleSubmit(onsubmit)}
          type="button"
          variant="default"
          radius={8}
          leftSection={<IoMdSave className="tw-relative tw-left-1  " />}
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
    </form>
  );
};
