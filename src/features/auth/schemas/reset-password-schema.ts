import { z } from "zod";

export const schema = z.object({
  email: z
    .string()
    .nonempty({ message: "Email is required" })
    .email("Invelid Email"),
});

type ResetPasswordFormData = z.infer<typeof schema>;
export default ResetPasswordFormData;
