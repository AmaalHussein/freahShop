import { z } from "zod"

export const changePasswordSchema = z.object({
    currentPassword:z.string().min(1, "this field can't be empty"),

    password: z.string().min(6, "at least 6 characters"),

    rePassword: z.string().min(6, "at least 6 characters"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  })

// type
export type ChangePasswordSchemaType = z.infer<typeof changePasswordSchema>
