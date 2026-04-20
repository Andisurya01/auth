import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios"
import { ApiError } from "@/types/auth.types"

// ─── Helper token ─────────────────────────────────────────────────────────────
// Satu titik baca/tulis token. Konsisten dengan useAuthStore.

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null
  return (
    localStorage.getItem("accessToken") ??
    sessionStorage.getItem("accessToken")
  )
}

// export function getRefreshToken(): string | null {
//   if (typeof window === "undefined") return null
//   return (
//     localStorage.getItem("refreshToken") ??
//     sessionStorage.getItem("refreshToken")
//   )
// }

export function saveTokens(
  accessToken: string,
//   refreshToken: string,
  rememberMe: boolean
): void {
  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem("accessToken", accessToken)
//   storage.setItem("refreshToken", refreshToken)

  // Pastikan tidak ada duplikasi di storage lain
  if (rememberMe) {
    sessionStorage.removeItem("accessToken")
    // sessionStorage.removeItem("refreshToken")
  } else {
    localStorage.removeItem("accessToken")
    // localStorage.removeItem("refreshToken")
  }
}

export function clearTokens(): void {
  ;["accessToken"/*"refreshToken"*/].forEach((key) => {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  })
}

// ─── Axios instance ───────────────────────────────────────────────────────────

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
  withCredentials: true, 
})

// ─── Request interceptor ──────────────────────────────────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error: unknown) => Promise.reject(error)
)

// ─── Response interceptor ─────────────────────────────────────────────────────
// Normalise error menjadi Error standar agar mutation.error selalu bertipe Error

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiError>) => {
    const message =
      error.response?.data?.message ?? error.message ?? "Terjadi kesalahan"
    const apiError: ApiError = {
      message,
      statusCode: error.response?.status ?? 0,
      fields: error.response?.data?.fields,
    }
    return Promise.reject(apiError)
  }
)

export default api