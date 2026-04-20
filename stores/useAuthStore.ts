import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { Permission, Role, User } from "@/types/auth.types"
import { saveTokens, clearTokens } from "@/lib/axios"
import { canAccessRoute, getDashboardPath, hasPermission } from "@/lib/roleConfig"

interface AuthState {
    user: User | null
    isAuthenticated: boolean

    // resetToken bersifat sementara — hanya hidup di memory Zustand,
    // tidak di-persist ke localStorage. Diisi setelah OTP valid,
    // dikosongkan setelah password berhasil diubah.
    resetToken: string | null
    role: Role | null
    dashboardPath: string

    // pendingEmail dipakai untuk carry email antar step
    // (VerifyEmail → OTP → NewPassword) tanpa harus re-input
    pendingEmail: string | null

    setAuth: (user: User, accessToken: string, /*refreshToken: string, */ rememberMe: boolean) => void
    clearAuth: () => void
    setResetToken: (token: string) => void
    clearResetToken: () => void
    setPendingEmail: (email: string) => void

    hasPermission: (permission: Permission) => boolean
    canAccess: (pathname: string) => boolean

}



export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            resetToken: null,     // tidak di-persist (lihat partialize)
            pendingEmail: null,   // tidak di-persist

            get role(): Role | null {
                return get().user?.role ?? null
            },
            get dashboardPath(): string {
                const role = get().user?.role
                return role ? getDashboardPath(role) : "/login"
            },


            setAuth: (user, accessToken, /*refreshToken,*/ rememberMe) => {
                Cookie
                saveTokens(accessToken, /*refreshToken,*/ rememberMe)
                set({ user, isAuthenticated: true })
            },


            clearAuth: () => {
                clearTokens()
                set({ user: null, isAuthenticated: false, resetToken: null, pendingEmail: null })
            },

            setResetToken: (token) => set({ resetToken: token }),
            clearResetToken: () => set({ resetToken: null }),
            setPendingEmail: (email) => set({ pendingEmail: email }),

            hasPermission: (permission) => {
                const role = get().user?.role
                if (!role) return false
                return hasPermission(role, permission)
            },

            canAccess: (pathname) => {
                const role = get().user?.role
                if (!role) return false
                return canAccessRoute(role, pathname)
            },
        }),
        {
            name: "auth-storage",
            storage: createJSONStorage(() => localStorage),
            // Hanya user & isAuthenticated yang di-persist.
            // resetToken & pendingEmail hilang saat tab/browser ditutup — by design.
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
)