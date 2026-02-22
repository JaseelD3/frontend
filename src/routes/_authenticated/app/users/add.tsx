"use client"

/**
 * Add User Sheet
 * ERP Flow:
 * UI → Hook(useCreateUser) → Service → Backend
 */

import { useState } from "react"
import { SideSheet } from "@/components/common/side-sheet"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { useCreateUser } from "@/hooks/api/user"
import { useForm } from "react-hook-form"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import type { CreateUserRequest } from "@/types/user"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const LANGUAGES = [
  "ENGLISH",
  "FRENCH",
  "GERMAN",
  "SPANISH",
  "ARABIC",
  "HINDI",
]

export function AddUserSheet({ open, onOpenChange }: Props) {
  const { mutateAsync, isPending } = useCreateUser()

  const form = useForm<CreateUserRequest>({
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      phone: "",
    },
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await mutateAsync(values)

      toast.success("User created successfully")
      onOpenChange(false)
      form.reset()
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? "Failed to create user")
    }
  })

  return (
    <SideSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Create User"
      description="Add a new user to the system"
      onSubmit={handleSubmit}
      submitting={isPending}
    >
      <Form {...form}>
        <form autoComplete="off" className="flex flex-col gap-4">

          {/* Full Name */}
          <FormField
            control={form.control}
            name="full_name"
            rules={{
              required: "Full name is required",
              minLength: { value: 2, message: "Minimum 2 characters" },
            }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Full Name <span className="text-red-500">*</span>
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
                  Email <span className="text-red-500">*</span>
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
                  Password <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    autoComplete="new-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder="Enter phone number" {...field} />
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