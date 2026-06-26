import { z } from "zod";

export const settingFormSchema = z.object({
    name: z.string().min(1, "Title is required"),
    email: z.string().email("Invalid email address"),
    number: z.string().min(1, "Number is required"),
    location: z.string().min(1, "Location is required"),
    currency: z.enum(["USD", "PKR"], {
        required_error: "Currency is required",
    }),
    bussinessType: z.enum(["Retail", "Manufacturing"], {
        required_error: "Business type is required",
    }),
    image: z
        .any()
        .refine((file) => file instanceof File, {
            message: "Image is required and must be a file",
        })
        .optional(),
});

export type SettingFormSchema = z.infer<typeof settingFormSchema>;
