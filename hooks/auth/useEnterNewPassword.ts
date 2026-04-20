import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { UseFormSetError } from "react-hook-form"
import { authService } from "@/services/authService"
import { useAuthStore } from "@/stores/useAuthStore"
import { EnterNewPasswordFormValues } from "@/lib/validations/auth.schema"
import { EnterNewPasswordRequest, EnterNewPasswordResponse, ApiError } from "@/types/auth.types"

interface UseEnterNewPasswordOptions {
  setError: UseFormSetError<EnterNewPasswordFormValues>
}

export function useEnterNewPassword({ setError }: UseEnterNewPasswordOptions) {
  const router = useRouter()
  const resetToken   = useAuthStore((s) => s.resetToken)
  const clearResetToken  = useAuthStore((s) => s.clearResetToken)
  const clearPendingEmail = useAuthStore((s) => s.setPendingEmail)

  return useMutation<EnterNewPasswordResponse, ApiError, EnterNewPasswordFormValues>({
    mutationFn: (values: EnterNewPasswordFormValues): Promise<EnterNewPasswordResponse> => {
      if (!resetToken) throw new Error("Sesi reset tidak valid. Ulangi dari awal.")

      const payload: EnterNewPasswordRequest = {
        resetToken,
        password: values.password,
        // confirmPassword tidak dikirim ke API — hanya validasi UI
      }
      return authService.enterNewPassword(payload)
    },

    onSuccess: () => {
      // Bersihkan state sementara setelah selesai
      clearResetToken()
      clearPendingEmail("")
      router.replace("/login")
    },

    onError: (error) => {
      if (error.fields) {
        Object.entries(error.fields).forEach(([field, message]) => {
          setError(field as keyof EnterNewPasswordFormValues, { type: "server", message })
        })
      } else {
        setError("root", { message: error.message })
      }
    },
  })
}