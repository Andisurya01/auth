import { LoginForm } from "@/components/features/auth/LoginForm";

export default function LoginPage() {
    return <div className="bg-red-50 grid grid-cols-2 h-screen">
        <div className="flex items-center justify-center">tes</div>
        <div className="flex bg-amber-200">
            <LoginForm />
        </div>
    </div>
}