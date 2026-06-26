import { z } from "zod";

export const schema = z.object({
  customer: z.string().min(1, "Customer is required"),
  title: z.string().min(1, "Title is required"),
  date: z.union([z.date(), z.null()]).refine((val) => val != null, {
    message: "Date is required",
  }),
  dueDate: z.union([z.date(), z.null()]).refine((val) => val != null, {
    message: "Due Date is required",
  }),

  items: z.array(
    z.object({
      id: z.string(),
      item: z.string(),
      price: z.number(),
      description: z.string(),
      quantity: z.number(),
      discountType: z.string(),
      discountValue: z.number().default(0),
    })
  ),
});

export const createItemSchema = z.object({
  id: z.string().default(crypto.randomUUID()),
  item: z.string().min(1, "Customer is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce
    .number()
    .min(1, "Price is required")
    .refine((val) => !isNaN(val), {
      message: "Invalid number format",
    }),
  quantity: z.number().min(1, "Quanitity is required"),
  discountType: z.string().optional().default("Percentage"),
  discountPrice: z.number().optional().default(0),
  discountValue: z.number().optional().default(0),
});

export type InvoiceFormSchema = z.infer<typeof schema>;
export type CreateItemSchema = z.infer<typeof createItemSchema>;
