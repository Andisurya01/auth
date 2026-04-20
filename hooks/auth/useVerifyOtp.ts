import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { UseFormSetError } from "react-hook-form"
import { authService } from "@/services/authService"
import { useAuthStore } from "@/stores/useAuthStore"
import { VerifyOtpFormValues } from "@/lib/validations/auth.schema"
import { VerifyOtpRequest, VerifyOtpResponse, ApiError } from "@/types/auth.types"

interface UseVerifyOtpOptions {
  setError: UseFormSetError<VerifyOtpFormValues>
}

export function useVerifyOtp({ setError }: UseVerifyOtpOptions) {
  const router = useRouter()
  const setResetToken = useAuthStore((s) => s.setResetToken)

  return useMutation<VerifyOtpResponse, ApiError, VerifyOtpFormValues>({
    mutationFn: (values: VerifyOtpFormValues): Promise<VerifyOtpResponse> => {
      const payload: VerifyOtpRequest = {
        otp: values.otp,
      }
      return authService.verifyOtp(payload)
    },

    onSuccess: (data) => {
      // Simpan resetToken di memory (Zustand, tidak di-persist)
      setResetToken(data.resetToken)
      router.push("/auth/new-password")
    },

    onError: (error) => {
      if (error.fields) {
        Object.entries(error.fields).forEach(([field, message]) => {
          setError(field as keyof VerifyOtpFormValues, { type: "server", message })
        })
      } else {
        setError("root", { message: error.message })
      }
    },
  })
}