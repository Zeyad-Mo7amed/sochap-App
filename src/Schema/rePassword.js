import * as z from "zod";

export const rePassword = z
  .object({
    password: z.string().min(1, "Required"),
    newPassword: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
  