import * as z from "zod";

export const loginSchema = z
  .object({
    email: z.string().nonempty("Email Is Required").email("Enter Avalid Email"),
    password: z
      .string()
      .nonempty("Password Is Required")
      .regex(/^.{8,}/, "Enter Avalid Password"),
  })
