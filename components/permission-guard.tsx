"use client"

import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

interface PermissionGuardProps {
  children: ReactNode
  userRole: string
  requiredRole?: "admin" | "editor" | "readonly"
  fallback?: ReactNode
}

export function PermissionGuard({ children, userRole, requiredRole, fallback }: PermissionGuardProps) {
  const roleHierarchy = { admin: 3, editor: 2, readonly: 1 }
  const userLevel = roleHierarchy[userRole as keyof typeof roleHierarchy] || 0
  const requiredLevel = roleHierarchy[requiredRole as keyof typeof roleHierarchy] || 1

  if (userLevel < requiredLevel) {
    return (
      fallback || (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>You don't have permission to access this feature.</AlertDescription>
        </Alert>
      )
    )
  }

  return children
}
