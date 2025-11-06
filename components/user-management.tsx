"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
import { PermissionGuard } from "@/components/permission-guard"
import { CrudErrorAlert } from "@/components/crud-error-alert"
import type { User } from "@/lib/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Trash2 } from "lucide-react"

interface UserManagementProps {
  companyId: string
}

export function UserManagement({ companyId }: UserManagementProps) {
  const { store, createUser } = useStore()
  const { currentUser } = useAuth()
  const { error, clearError, deleteUser, updateUser } = useCrud()
  const [newUserEmail, setNewUserEmail] = useState("")
  const [selectedRole, setSelectedRole] = useState<"admin" | "editor" | "readonly">("editor")
  const [loading, setLoading] = useState(false)

  const companyUsers = store.users.filter((u) => u.companyId === companyId)

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return

    setLoading(true)
    try {
      createUser(newUserEmail, companyId, selectedRole, currentUser.id)
      setNewUserEmail("")
      setSelectedRole("editor")
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = (userId: string, newRole: User["role"]) => {
    if (!currentUser) return
    updateUser(userId, { role: newRole, isAdmin: newRole === "admin" }, currentUser.id, currentUser.role)
  }

  const handleDeleteUser = (userId: string) => {
    if (!currentUser) return
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(userId, currentUser.id, currentUser.role)
    }
  }

  if (!currentUser) {
    return <div>Loading...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users</CardTitle>
        <CardDescription>Manage company users and their roles</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <CrudErrorAlert error={error} onDismiss={clearError} />

        <PermissionGuard userRole={currentUser.role} requiredRole="admin">
          <form onSubmit={handleAddUser} className="flex gap-2">
            <Input
              placeholder="user@example.com"
              type="email"
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              required
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">{selectedRole}</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSelectedRole("admin")}>Admin</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedRole("editor")}>Editor</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedRole("readonly")}>Read-only</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button type="submit" disabled={loading}>
              Add User
            </Button>
          </form>
        </PermissionGuard>

        <div className="space-y-2">
          {companyUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <div>
                <p className="font-medium">{user.email}</p>
                <p className="text-sm text-muted-foreground">{user.role}</p>
              </div>
              <div className="flex gap-2">
                <PermissionGuard userRole={currentUser.role} requiredRole="admin">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        Change Role
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleRoleChange(user.id, "admin")}>Admin</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChange(user.id, "editor")}>Editor</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleRoleChange(user.id, "readonly")}>
                        Read-only
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteUser(user.id)}
                    disabled={user.id === currentUser.id}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </PermissionGuard>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
