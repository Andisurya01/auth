import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { authService } from "@/services/authService"
import { useAuthStore } from "@/stores/useAuthStore"
import { LogoutResponse, ApiError } from "@/types/auth.types"
import { getAccessToken } from "@/lib/axios"
// import { getRefreshToken } from "@/lib/axios"

export function useLogout() {
  const router = useRouter()
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const queryClient = useQueryClient()

  return useMutation<LogoutResponse, ApiError, void>({
    mutationFn: (): Promise<LogoutResponse> => {
      const token = getAccessToken() ?? ""
      return authService.logout({token})
    },

    onSuccess: () => {
      clearAuth()
      // Bersihkan semua cache React Query — data user lain jangan bocor
      queryClient.clear()
      router.replace("/login")
    },

    onError: () => {
      // Logout tetap jalan di client meski server gagal
      clearAuth()
      queryClient.clear()
      router.replace("/login")
    },
  })
}