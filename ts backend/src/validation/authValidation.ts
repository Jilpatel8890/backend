import { z } from "zod";

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must contain at least 3 characters")
    .max(50, "Name cannot exceed 50 characters"),

  email: z.email("Invalid email address").transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password cannot exceed 20 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Password must contain uppercase, lowercase, number and special character"
    ),
});

export type SignUpDto = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  email: z.email("Invalid email address").transform((email) => email.toLowerCase()),

  password: z.string().min(1, "Password is required"),
});

export type LoginDto = z.infer<typeof loginSchema>;

export const verifyOtpSchema = z.object({
  email: z.email("Invalid email address").transform((email) => email.toLowerCase()),

  otp: z
    .string()
    .trim()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d+$/, "OTP must contain only numbers"),
});

export type VerifyOtpDto = z.infer<typeof verifyOtpSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email("Invalid email address").transform((email) => email.toLowerCase()),
});

export type ForgotPasswordDto = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  email: z.email("Invalid email address").transform((email) => email.toLowerCase()),

  otp: z
    .string()
    .trim()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d+$/, "OTP must contain only numbers"),

  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(20)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Password must contain uppercase, lowercase, number and special character"
    ),
});

export type ResetPasswordDto = z.infer<typeof resetPasswordSchema>;

export const resendOtpSchema = z.object({
  email: z
    .email("Invalid email address")
    .transform((email) => email.toLowerCase()),
});

export type ResendOtpDto = z.infer<typeof resendOtpSchema>;