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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useProcessEditor } from "@/hooks/use-process-editor"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
import type { ActivityType, Activity } from "@/lib/types"
import { Trash2, Edit2 } from "lucide-react"

interface ActivityManagementProps {
  processId: string
}

export function ActivityManagement({ processId }: ActivityManagementProps) {
  const { process, addActivity } = useProcessEditor(processId)
  const { store } = useStore()
  const { currentUser } = useAuth()
  const { error, clearError, deleteActivity, updateActivity } = useCrud()
  const [formData, setFormData] = useState({
    name: "",
    type: "task" as ActivityType,
    description: "",
    roleId: "",
  })
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null)

  if (!process || !currentUser) return null

  const roles = store.roles.filter((r) => r.companyId === process.companyId)

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingActivityId) {
      updateActivity(
        processId,
        editingActivityId,
        {
          name: formData.name,
          type: formData.type,
          description: formData.description,
          roleId: formData.roleId || null,
        },
        currentUser.id,
        currentUser.role,
      )
      setEditingActivityId(null)
    } else {
      const x = Math.random() * 400
      const y = Math.random() * 300
      addActivity(formData.name, formData.type, formData.description, formData.roleId || null, x, y)
    }

    setFormData({ name: "", type: "task", description: "", roleId: "" })
    setDialogOpen(false)
  }

  const handleDeleteActivity = (activityId: string) => {
    if (window.confirm("Are you sure you want to delete this activity?")) {
      deleteActivity(processId, activityId, currentUser.id, currentUser.role)
    }
  }

  const handleEditActivity = (activity: Activity) => {
    setEditingActivityId(activity.id)
    setFormData({
      name: activity.name,
      type: activity.type,
      description: activity.description,
      roleId: activity.roleId || "",
    })
    setDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Activities</h3>
        <PermissionGuard userRole={currentUser.role} requiredRole="editor">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>{editingActivityId ? "Edit Activity" : "Add Activity"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingActivityId ? "Edit Activity" : "Add Activity"}</DialogTitle>
                <DialogDescription>Create or modify an activity in this process</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddActivity} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Activity Name</label>
                  <Input
                    placeholder="Review Application"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Activity Type</label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as ActivityType })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="task">Task</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="subprocess">Sub-process</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe the activity..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Responsible Role</label>
                  <Select
                    value={formData.roleId}
                    onValueChange={(value) => setFormData({ ...formData, roleId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.id} value={role.id}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" className="w-full">
                  {editingActivityId ? "Update Activity" : "Add Activity"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {process.activities.map((activity) => {
          const role = roles.find((r) => r.id === activity.roleId)
          return (
            <Card key={activity.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{activity.name}</CardTitle>
                    <CardDescription>{activity.type}</CardDescription>
                  </div>
                  <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEditActivity(activity)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteActivity(activity.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </PermissionGuard>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm">{activity.description}</p>
                {role && (
                  <p className="text-sm text-muted-foreground">
                    Responsible Role: <strong>{role.name}</strong>
                  </p>
                )}
              </CardContent>
            </Card>
          )
        })}

        {process.activities.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">No activities yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
