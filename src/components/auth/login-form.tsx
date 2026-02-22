/**
 * Login form: email/password, Firebase sign-in, redirect on success.
 * All login state and handlers live here.
 */

import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useLogin } from "@/hooks/api/auth/use-auth"
import { LoginRequest } from "@/types/user"
import { toast } from "sonner"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const loginMutation = useLogin()

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
  const data: LoginRequest = {
      email: email.trim(),
      password,
    }

    loginMutation.mutate(data, {
      onSuccess: (response) => {
        if (response.success) {
          toast.success(response.message)
          // alert(response.message)
          navigate({ to: "/app" })   
        } else {
          toast.error(response.message || "Login failed")
        }
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message ||
          "Login failed. Please try again."
        )
      },
    })
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            disabled={loading}
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            disabled={loading}
          />
        </Field>
        {error && (
          <FieldError data-invalid className="text-destructive text-sm">
            {error}
          </FieldError>
        )}
        <Field>
          <div className="flex gap-2">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Signing in…" : "Login"}
            </Button>
          </div>
        </Field>
      </FieldGroup>
    </form>
  )
}
