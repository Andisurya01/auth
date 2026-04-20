import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { UseFormSetError } from "react-hook-form"
import { authService } from "@/services/authService"
import { useAuthStore } from "@/stores/useAuthStore"
import { LoginFormValues } from "@/lib/validations/auth.schema"
import { LoginRequest, LoginResponse, ApiError } from "@/types/auth.types"
import { getDashboardPath } from "@/lib/roleConfig"

interface UseLoginOptions {
  setError: UseFormSetError<LoginFormValues>
}

export function useLogin({ setError }: UseLoginOptions) {
  const router = useRouter()
  const setAuth = useAuthStore((s) => s.setAuth)

  return useMutation<LoginResponse, ApiError, LoginFormValues>({
    mutationFn: (values: LoginFormValues): Promise<LoginResponse> => {
      const payload: LoginRequest = {
        email: values.email,
        password: values.password,
      }
      console.log(payload);
      
      return authService.login(payload)
    },

    onSuccess: (data, variables) => {
      setAuth(data.user, data.token, /*data.refreshToken,*/ variables.rememberMe)
      
      const destination = getDashboardPath(data.user.role)
      router.replace(destination)
    },

    onError: (error) => {
      if (error.fields) {
        Object.entries(error.fields).forEach(([field, message]) => {
          setError(field as keyof LoginFormValues, { type: "server", message })
        })
      } else {
        setError("root", { message: error.message })
      }
    },
  })
}