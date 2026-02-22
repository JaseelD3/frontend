/**
 * Add Admin Sheet
 * Using shadcn Form components + RHF (NO ZOD)
 */

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"

import { SideSheet } from "@/components/common/side-sheet"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { useCreateAdmin } from "@/hooks/api/use-admin"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

interface AddAdminForm {
  full_name: string
  email: string
  password: string
}

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddAdminSheet({ open, onOpenChange }: Props) {
  const { createAdmin, isCreating } = useCreateAdmin()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<AddAdminForm>({
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
    },
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await createAdmin(values)

      toast.success("Admin created successfully")
      onOpenChange(false)
      form.reset()
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? "Failed to create admin")
    }
  })

  return (
    <SideSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Create Admin"
      description="Add a new admin"
      onSubmit={handleSubmit}
      submitting={isCreating}
    >
      <Form {...form}>
        <form autoComplete="off" className="flex flex-col gap-4">

          {/* Full Name */}
          <FormField
            control={form.control}
            name="full_name"
            rules={{
              required: "Name is required",
              minLength: { value: 2, message: "Minimum 2 characters" },
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Full Name<span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Email<span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Enter email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            rules={{
              required: "Password is required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Password<span className="text-red-500">*</span>
                </FormLabel>

                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter password"
                      {...field}
                      className="pr-10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewOffSlashIcon : ViewIcon}
                        strokeWidth={2}
                        className="size-4"
                      />
                    </button>
                  </div>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

        </form>
      </Form>
    </SideSheet>
  )
}