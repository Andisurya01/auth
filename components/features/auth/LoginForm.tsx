"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react"

import { LoginFormValues } from "@/lib/validations/auth.schema"
import { loginResolver } from "@/lib/resolvers/auth.resolver"
import { useLogin } from "@/hooks/auth/useLogin"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const form = useForm<LoginFormValues>({
    resolver: loginResolver,
    defaultValues: { email: "", password: "", rememberMe: false },
  })

  const { mutate: login, isPending } = useLogin({
    setError: form.setError,
  })

  const onSubmit = (values: LoginFormValues): void => login(values)

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full" noValidate>

      {form.formState.errors.root && (
        <Alert variant="destructive">
          <AlertDescription>{form.formState.errors.root.message}</AlertDescription>
        </Alert>
      )}

      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                placeholder="nama@contoh.com"
                autoComplete="email"
                disabled={isPending}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <div className="relative">
                <Input
                  {...field}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={isPending}
                  aria-invalid={fieldState.invalid}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <div className="flex items-center justify-between">
        <Controller
          name="rememberMe"
          control={form.control}
          render={({ field }) => (
            <Field orientation="horizontal" className="gap-2">
              <Checkbox
                id="rememberMe"
                name={field.name}
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={isPending}
              />
              <FieldLabel htmlFor="rememberMe" className="font-normal cursor-pointer">
                Ingat saya
              </FieldLabel>
            </Field>
          )}
        />
        <a
          href="/auth/verify-email"
          className="text-sm text-primary hover:underline underline-offset-4"
        >
          Lupa password?
        </a>
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Masuk...</>
        ) : (
          <><LogIn className="mr-2 h-4 w-4" />Masuk</>
        )}
      </Button>
    </form>
  )
}