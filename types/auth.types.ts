
export interface Otp{
    id : string
    code : string
    userId : string
    user : User
    expiresAt : string
}

export type Role = "admin" | "user" | "STAFF"

export interface User {
  id: string
  name: string
  email: string
  role: Role
  otps: Otp[]
}

export type Permission =
  | "dashboard:admin"
  | "dashboard:user"



export interface LoginRequest {
  email: string
  password: string
}

export interface LogoutRequest {
  token: string
}

export interface VerifyEmailRequest {
  email: string
}

export interface VerifyOtpRequest {
  otp: string
}

export interface EnterNewPasswordRequest {
  resetToken: string  
  password: string
}

// ─── Response shapes (dari API) ──────────────────────────────────────────────

export interface LoginResponse {
  user: User
  token: string
}

export interface VerifyEmailResponse {
  message: string
}

export interface VerifyOtpResponse {
  resetToken: string   // token sementara, hanya untuk reset password
  expiresAt: string    // ISO string, tampilkan countdown di UI
}

export interface EnterNewPasswordResponse {
  message: string
}

export interface LogoutResponse {
  message: string
}

// ─── API error ───────────────────────────────────────────────────────────────

export interface ApiError {
  message: string
  statusCode: number
  fields?: Record<string, string>  // field-specific error dari server
}