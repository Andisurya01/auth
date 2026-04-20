import type { Metadata } from "next"
import { UserInfo } from "@/components/features/dashboard/UserInfo"
 
export const metadata: Metadata = { title: "User Dashboard — MyApp" }
 
export default function UserDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">User Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Anda login sebagai <span className="font-medium">user</span>.
        </p>
      </div>
      <UserInfo />
    </div>
  )
}
 