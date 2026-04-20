import api from "@/lib/axios"
import {
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  LogoutResponse,
  VerifyEmailRequest,
  VerifyEmailResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  EnterNewPasswordRequest,
  EnterNewPasswordResponse,
} from "@/types/auth.types"

export const authService = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const {data} = await api.post<LoginResponse>("/auth/login", payload) 
    console.log(data.data.token)
    return data.data
  },

  logout: async (payload: LogoutRequest): Promise<LogoutResponse> => {
    const { data } = await api.post<LogoutResponse>("/auth/logout", payload)
    return data
  },

  verifyEmail: async (payload: VerifyEmailRequest): Promise<VerifyEmailResponse> => {
    const { data } = await api.post<VerifyEmailResponse>("/auth/verify-email", payload)
    return data
  },

  verifyOtp: async (payload: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
    const { data } = await api.post<VerifyOtpResponse>("/auth/verify-otp", payload)
    return data
  },

  enterNewPassword: async (payload: EnterNewPasswordRequest): Promise<EnterNewPasswordResponse> => {
    const { data } = await api.post<EnterNewPasswordResponse>("/auth/reset-password", payload)
    return data
  },
}