// // Cara 2 — custom hook agar lebih reusable
// // hooks/usePermission.ts

// import { useAuthStore } from "@/stores/useAuthStore"
// import { Permission } from "@/types/auth.types"

// export function usePermission(permission: Permission): boolean {
//   return useAuthStore((s) => s.hasPermission(permission))
// }

// export function usePermissions(permissions: Permission[]): boolean {
//   return useAuthStore((s) => permissions.every((p) => s.hasPermission(p)))
// }

// // Pakai di komponen
// export function PublishButton() {
//   const canPublish = usePermission("content:publish")
//   if (!canPublish) return null
//   return <Button>Publish</Button>
// }

// // Butuh semua permission terpenuhi
// export function AdminPanel() {
//   const canAccess = usePermissions(["users:read", "settings:write"])
//   if (!canAccess) return null
//   return <Panel />
// }