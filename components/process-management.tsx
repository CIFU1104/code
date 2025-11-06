"use client"

import type React from "react"

import { useState } from "react"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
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
import { ProcessEditor } from "./process-editor"
import { Trash2, Edit2 } from "lucide-react"

interface ProcessManagementProps {
  companyId: string
}

export function ProcessManagement({ companyId }: ProcessManagementProps) {
  const { store, createProcess } = useStore()
  const { currentUser } = useAuth()
  const { error, clearError, deleteProcess, updateProcess } = useCrud()
  const [selectedProcessId, setSelectedProcessId] = useState<string | null>(null)
  const [editingProcessId, setEditingProcessId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
  })
  const [dialogOpen, setDialogOpen] = useState(false)

  const companyProcesses = store.processes.filter((p) => p.companyId === companyId && p.status !== "inactive")

  const handleCreateProcess = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) return

    if (editingProcessId) {
      updateProcess(editingProcessId, formData as any, currentUser.id, currentUser.role)
      setEditingProcessId(null)
    } else {
      createProcess(companyId, formData.name, formData.description, formData.category, currentUser.id)
    }

    setFormData({ name: "", description: "", category: "" })
    setDialogOpen(false)
  }

  const handleDeleteProcess = (processId: string) => {
    if (!currentUser) return
    if (window.confirm("Are you sure you want to delete this process?")) {
      deleteProcess(processId, currentUser.id, currentUser.role)
    }
  }

  const handleEditProcess = (processId: string) => {
    const process = store.processes.find((p) => p.id === processId)
    if (process) {
      setEditingProcessId(processId)
      setFormData({
        name: process.name,
        description: process.description,
        category: process.category,
      })
      setDialogOpen(true)
    }
  }

  const handleStatusChange = (processId: string, newStatus: string) => {
    if (!currentUser) return
    updateProcess(processId, { status: newStatus as any }, currentUser.id, currentUser.role)
  }

  if (!currentUser) {
    return <div>Loading...</div>
  }

  if (selectedProcessId) {
    return <ProcessEditor processId={selectedProcessId} onBack={() => setSelectedProcessId(null)} />
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Processes</h2>
        <PermissionGuard userRole={currentUser.role} requiredRole="editor">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>{editingProcessId ? "Edit Process" : "Create Process"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingProcessId ? "Edit Process" : "Create New Process"}</DialogTitle>
                <DialogDescription>Define a business process</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateProcess} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Process Name</label>
                  <Input
                    placeholder="Customer Onboarding"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe the process..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Input
                    placeholder="e.g., HR, Finance, Operations"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingProcessId ? "Update Process" : "Create Process"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {companyProcesses.map((process) => (
          <Card
            key={process.id}
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedProcessId(process.id)}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle>{process.name}</CardTitle>
                  <CardDescription>{process.category}</CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                    <Select value={process.status} onValueChange={(value) => handleStatusChange(process.id, value)}>
                      <SelectTrigger className="w-32" onClick={(e) => e.stopPropagation()}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </PermissionGuard>
                  <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEditProcess(process.id)
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </PermissionGuard>
                  <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteProcess(process.id)
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </PermissionGuard>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">{process.description}</p>
              <p className="text-xs text-muted-foreground">
                v{process.version} • {process.activities.length} activities • {process.arcs.length} connections
              </p>
            </CardContent>
          </Card>
        ))}

        {companyProcesses.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No processes yet</p>
              <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Create your first process</Button>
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
