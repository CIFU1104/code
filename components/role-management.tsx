"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PermissionGuard } from "@/components/permission-guard"
import { CrudErrorAlert } from "@/components/crud-error-alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
import { Trash2 } from "lucide-react"

interface RoleManagementProps {
  companyId: string
}

export function RoleManagement({ companyId }: RoleManagementProps) {
  const { store, createProcessRole } = useStore()
  const { currentUser } = useAuth()
  const { error, clearError, deleteRole } = useCrud()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })
  const [dialogOpen, setDialogOpen] = useState(false)

  const companyRoles = store.roles.filter((r) => r.companyId === companyId)
  const companyProcesses = store.processes.filter((p) => p.companyId === companyId)

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return

    createProcessRole(companyId, formData.name, formData.description, currentUser.id)
    setFormData({ name: "", description: "" })
    setDialogOpen(false)
  }

  const handleDeleteRole = (roleId: string) => {
    if (!currentUser) return
    if (window.confirm("Are you sure you want to delete this role?")) {
      deleteRole(roleId, currentUser.id, currentUser.role)
    }
  }

  const getProcessesUsingRole = (roleId: string) => {
    return companyProcesses.filter((process) => process.activities.some((activity) => activity.roleId === roleId))
  }

  if (!currentUser) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Process Roles</h2>
        <PermissionGuard userRole={currentUser.role} requiredRole="editor">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>Create Role</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Process Role</DialogTitle>
                <DialogDescription>Define a new role for process activities</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateRole} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Role Name</label>
                  <Input
                    placeholder="e.g., Supervisor, Analyst, Auditor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe the responsibilities of this role..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Create Role
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {companyRoles.map((role) => {
          const processesUsing = getProcessesUsingRole(role.id)
          return (
            <Card key={role.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{role.name}</CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </div>
                  <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteRole(role.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </PermissionGuard>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Used in {processesUsing.length} process(es)</p>
                  {processesUsing.length > 0 ? (
                    <div className="space-y-1">
                      {processesUsing.map((process) => (
                        <p key={process.id} className="text-sm text-muted-foreground">
                          • {process.name}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Not used in any process yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}

        {companyRoles.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No roles yet</p>
              <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Create your first role</Button>
                  </DialogTrigger>
                </Dialog>
              </PermissionGuard>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
