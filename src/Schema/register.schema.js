import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name Is Required")
      .min(3, "Name Must Be At Least 3 Charcter")
      .max(15, "Name Must Be Max 10 Charcters"),
    email: z.string().nonempty("Email Is Required").email("Enter Avalid Email"),
    password: z
      .string()
      .nonempty("Password Is Required")
      .regex(/^.{8,}/, "Enter Avalid Password"),
    rePassword: z.string().nonempty("Confirm Password Is Required"),
    dateOfBirth: z.string().nonempty("Date Of Birth Is Required").refine((data) => {
      let currentYear = new Date().getFullYear();
      let selectedYear = new Date(data).getFullYear();
      let age = currentYear - selectedYear ;
      return age >= 18
    },'Age Not Allowed less than 18 Years Old' ),
    gender: z.enum(["female", "male"], "Enter Female Or Male"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Password Not Matched",
    path: ["rePassword"],
  });
