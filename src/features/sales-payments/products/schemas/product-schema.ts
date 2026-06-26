import { z } from "zod";

export const productFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    price: z.string()
        .min(1, "Price is required")
        .refine((val) => !isNaN(Number(val)), {
            message: "Price must be a valid number",
        })
        .transform((val) => Number(val)),
    description: z.string().min(1, "Description is required"),

});

export type ProductFormSchema = z.infer<typeof productFormSchema>;
