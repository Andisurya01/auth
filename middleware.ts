import { NextRequest, NextResponse } from "next/server"
import { Role } from "@/types/auth.types"
import { canAccessRoute, getDashboardPath } from "@/lib/roleConfig"

const PUBLIC_ROUTES = [
  "/login",
  "/auth/verify-email",
  "/auth/otp",
  "/auth/new-password",
]

// Decode JWT payload tanpa verifikasi signature (verifikasi ada di server).
// Middleware hanya butuh role untuk routing — bukan untuk keputusan keamanan.
// Keamanan sesungguhnya ada di API server yang verifikasi token penuh.
function decodeJwtPayload(token: string): { role?: Role; exp?: number } | null {
  try {
    const payloadBase64 = token.split(".")[1]
    if (!payloadBase64) return null
    const decoded = atob(payloadBase64.replace(/-/g, "+").replace(/_/g, "/"))
    return JSON.parse(decoded)
  } catch {
    return null
  }
}

function isTokenExpired(payload: { exp?: number }): boolean {
  if (!payload.exp) return true
  return Date.now() >= payload.exp * 1000
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("accessToken")?.value

  const isPublic = PUBLIC_ROUTES.some((r) => pathname.startsWith(r))

  // Belum login → arahkan ke login kecuali route publik
  if (!token) {
    if (isPublic) return NextResponse.next()
    const url = new URL("/login", request.url)
    url.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(url)
  }

  const payload = decodeJwtPayload(token)

  // Token tidak valid atau expired → hapus cookie dan redirect login
  if (!payload || isTokenExpired(payload)) {
    const response = NextResponse.redirect(new URL("/login", request.url))
    response.cookies.delete("accessToken")
    return response
  }

  const role = payload.role

  // Sudah login tapi akses route publik → redirect ke dashboard sesuai role
  if (isPublic) {
    const destination = role ? getDashboardPath(role) : "/dashboard"
    return NextResponse.redirect(new URL(destination, request.url))
  }

  // Akses route protected — cek apakah role punya izin
  if (role && pathname.startsWith("/dashboard")) {
    const allowed = canAccessRoute(role, pathname)
    if (!allowed) {
      // Redirect ke dashboard milik role ini, bukan 403
      const destination = getDashboardPath(role)
      return NextResponse.redirect(new URL(destination, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api|.*\\..*$).*)"],
}