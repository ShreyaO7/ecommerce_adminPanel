import { z } from "zod";

export const signupSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
  
  email: z.string().email("Invalid email address"),

  mobileNo: z
    .string()
    .min(10, "Mobile number must be 10 digits")
    .max(10, "Mobile number must be 10 digits"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});