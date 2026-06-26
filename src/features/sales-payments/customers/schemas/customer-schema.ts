import { z } from "zod";

export const customerFormSchema = z.object({
    customerName: z.string().min(1, "Customer name is required"),
    type: z.enum(["Contract", "Regular"]),
    email: z.string().email("Invalid email address"),
    phone: z
        .string()
        .min(1, "Phone number is required")
        .regex(/^\d+$/, "Phone number must contain only digits"),
});

export type CustomerFormSchema = z.infer<typeof customerFormSchema>;
