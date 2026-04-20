import { Role, Permission } from "@/types/auth.types"

// ─── Tipe konfigurasi ─────────────────────────────────────────────────────────

interface RoleConfig {
  dashboardPath: string          // redirect setelah login
  permissions: Permission[]      // semua yang boleh dilakukan role ini
  allowedRoutes: string[]        // prefix route yang boleh diakses
}

// ─── Konfigurasi per role ─────────────────────────────────────────────────────
// Record<Role, RoleConfig> memastikan semua role terdefinisi.
// Kalau tambah role baru di types tapi lupa di sini → TypeScript error.

export const ROLE_CONFIG: Record<Role, RoleConfig> = {
  admin: {
    dashboardPath: "/dashboard/admin",
    permissions: [
      "dashboard:admin",
    ],
    allowedRoutes: ["/dashboard"],   // admin boleh akses semua sub-route /dashboard
  },
  user: {
    dashboardPath: "/dashboard/user",
    permissions: [
      "dashboard:user",
    ],
    allowedRoutes: ["/dashboard/user"],
  },
  STAFF: {
    dashboardPath: "/dashboard/user",
    permissions: [
      "dashboard:user",
    ],
    allowedRoutes: ["/dashboard/user"],
  },
}

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getDashboardPath(role: Role): string {
  return ROLE_CONFIG[role].dashboardPath
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_CONFIG[role].permissions.includes(permission)
}

export function canAccessRoute(role: Role, pathname: string): boolean {
  return ROLE_CONFIG[role].allowedRoutes.some((route) =>
    pathname.startsWith(route)
  )
}

export function getPermissions(role: Role): Permission[] {
  return ROLE_CONFIG[role].permissions
}