import { z } from "zod";

export const vendorFormSchema = z.object({
    vendorName: z.string().min(1, "Vendor name is required"),
    type: z.enum(["Contract", "Regular"]),
    email: z.string().email("Invalid email address"),
    phone: z
        .string()
        .min(1, "Phone number is required")
        .regex(/^\d+$/, "Phone number must contain only digits"),
});

export type VendorFormSchema = z.infer<typeof vendorFormSchema>;
