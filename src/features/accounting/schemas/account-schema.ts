import { z } from "zod";

export const accountFormSchema = z.object({
    title: z.string().min(1, "Title is required"),
    type: z.enum(["Current", "Saving"]),
    description: z.string().min(1, "Description is required"),

});

export type AccountFormSchema = z.infer<typeof accountFormSchema>;
