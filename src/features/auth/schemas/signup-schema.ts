import { z } from "zod";

export const schema = z.object({
    username: z
        .string()
        .min(3, { message: "Username must be at least 3 characters long" }),
    email: z
        .string()
        .nonempty({ message: "Email is required" })
        .email({ message: "Invalid Email" }),
    password: z
        .string()
        .nonempty({ message: "Password is required" })
        .min(8, { message: "Password must be at least 8 characters long" }),
});

type FormField = z.infer<typeof schema>;
export default FormField;