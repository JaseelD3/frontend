/**
 * Login route: redirect if already authenticated, otherwise render layout + LoginForm.
 * Waits for auth loading so we don't flash the login form on refresh.
 */

import { useEffect } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"

import { LoginForm } from "@/components/auth/login-form"
import { LoginPanel } from "@/components/auth/login-panel"
// import { useAuth } from "@/context/auth-provider"

export const Route = createFileRoute("/auth/login")({
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  // const { loading, isAuthenticated } = useAuth()

  // useEffect(() => {
  //   if (!loading && isAuthenticated) {
  //     navigate({ to: "/" })
  //   }
  // }, [loading, isAuthenticated, navigate])

  // if (loading) {
  //   return (
  //     <div className="flex min-h-svh items-center justify-center">
  //       <div className="text-muted-foreground text-sm">Loading…</div>
  //     </div>
  //   )
  // }

  // if (isAuthenticated) {
  //   return null
  // }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      
      <div className="m-3 w-full">
        <LoginPanel />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <span className="flex items-center gap-2 font-medium">
            <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md text-xs font-bold">
              O
            </span>
            OverPlatform
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  )
}
