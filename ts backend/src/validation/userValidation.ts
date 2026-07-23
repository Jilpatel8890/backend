import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().trim().min(3, "Name must contain at least 3 characters").max(50),

  email: z.email("Invalid email address").toLowerCase(),

  password: z
    .string()
    .min(8, "Password should be minimum 8 characters")
    .max(20)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Password must contain uppercase, lowercase, number and special character"
    ),

  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),

  roleId: z.number().positive(),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  name: z.string().trim().min(3).max(50).optional(),

  email: z.email().toLowerCase().optional(),

  password: z
    .string()
    .min(8)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, "Weak password")
    .optional(),

  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/)
    .optional(),

  roleId: z.number().positive().optional(),
});

export type UpdateUserDto = z.infer<typeof updateUserSchema>;

export const userIdSchema = z.object({
  id: z.coerce.number().positive("Invalid user id"),
});
