"use client"

import { useAuthStore } from "@/stores/useAuthStore"
import { ROLE_CONFIG } from "@/lib/roleConfig"

const ROLE_LABEL: Record<string, string> = {
  admin:   "Administrator",
  manager: "Manager",
  editor:  "Editor",
  user:    "User",
}

const ROLE_COLOR: Record<string, string> = {
  admin:   "bg-red-100 text-red-800",
  manager: "bg-blue-100 text-blue-800",
  editor:  "bg-purple-100 text-purple-800",
  user:    "bg-gray-100 text-gray-800",
}

export function UserInfo() {
  const user = useAuthStore((s) => s.user)

  if (!user) return null

  const permissions = ROLE_CONFIG[user.role]?.permissions ?? []

  return (
    <div className="rounded-xl border bg-card p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-xl font-semibold text-blue-700">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <span className={[
            "inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full",
            ROLE_COLOR[user.role] ?? ROLE_COLOR.user,
          ].join(" ")}>
            {ROLE_LABEL[user.role] ?? user.role}
          </span>
        </div>
      </div>

      {/* Permissions */}
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
          Permissions aktif ({permissions.length})
        </p>
        <div className="flex flex-wrap gap-1.5">
          {permissions.map((p) => (
            <span
              key={p}
              className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded font-mono"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}