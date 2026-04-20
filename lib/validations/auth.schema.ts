import { z } from "zod"

const emailField = z
  .string()
  .min(1, "Email wajib diisi")
  .email("Format email tidak valid")

const passwordField = z
  .string()
  .min(1, "Password wajib diisi")
  .min(8, "Minimal 8 karakter")
  .regex(/[A-Z]/, "Harus ada huruf kapital")
  .regex(/[0-9]/, "Harus ada angka")

const otpField = z
  .string()
  .length(6, "Kode OTP harus 6 digit")
  .regex(/^\d+$/, "Hanya angka")


export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Password wajib diisi"),
  rememberMe: z.boolean().default(false),
})

export const verifyEmailSchema = z.object({
  email: emailField,
})

export const verifyOtpSchema = z.object({
  otp: otpField,
})

export const enterNewPasswordSchema = z
  .object({
    password: passwordField,
    confirmPassword: z.string().min(1, "Wajib diisi"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password tidak cocok",
    path: ["confirmPassword"],
  })


export type LoginFormValues         = z.infer<typeof loginSchema>
export type VerifyEmailFormValues   = z.infer<typeof verifyEmailSchema>
export type VerifyOtpFormValues     = z.infer<typeof verifyOtpSchema>
export type EnterNewPasswordFormValues = z.infer<typeof enterNewPasswordSchema>