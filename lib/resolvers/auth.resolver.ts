import { zodResolver } from "@hookform/resolvers/zod"
import {
    loginSchema,
    verifyEmailSchema,
    verifyOtpSchema,
    enterNewPasswordSchema,
} from "@/lib/validations/auth.schema"

// Semua resolver dalam satu file.
// Komponen hanya import resolver, tidak perlu tahu tentang schema mentah.
// Schema tetap bisa dipakai di server (API route) tanpa menarik hookform.

export const loginResolver = zodResolver(loginSchema)
export const verifyEmailResolver = zodResolver(verifyEmailSchema)
export const verifyOtpResolver = zodResolver(verifyOtpSchema)
export const enterNewPasswordResolver = zodResolver(enterNewPasswordSchema)