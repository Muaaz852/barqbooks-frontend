import { z } from "zod";

export const schema = z.object({
    phone: z
        .number()
        .min(3, { message: "Please enter the phone no." }),

    location: z
        .string()
        .min(3, { message: "Please select the location" }),
    business_type: z
        .string({ message: "Please select business type" }),
});

type FormField = z.infer<typeof schema>;
export default FormField;