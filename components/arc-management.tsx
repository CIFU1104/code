"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
import type { Arc } from "@/lib/types"
import { Trash2, Edit2 } from "lucide-react"

interface ArcManagementProps {
  processId: string
}

export function ArcManagement({ processId }: ArcManagementProps) {
  const { process, addArc } = useProcessEditor(processId)
  const { currentUser } = useAuth()
  const { error, clearError, deleteArc, updateArc } = useCrud()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingArcId, setEditingArcId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    sourceId: "",
    targetId: "",
    condition: "",
  })

  if (!process || !currentUser) return null

  const elementOptions = [
    ...process.activities.map((a) => ({ id: a.id, name: `Activity: ${a.name}`, type: "activity" })),
    ...process.gateways.map((g) => ({ id: g.id, name: `Gateway: ${g.type}`, type: "gateway" })),
  ]

  const handleAddArc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.sourceId || !formData.targetId) {
      clearError()
      return
    }

    if (editingArcId) {
      updateArc(processId, editingArcId, { condition: formData.condition }, currentUser.id, currentUser.role)
      setEditingArcId(null)
    } else {
      addArc(formData.sourceId, formData.targetId, formData.condition || undefined)
    }

    setFormData({ sourceId: "", targetId: "", condition: "" })
    setDialogOpen(false)
  }

  const handleDeleteArc = (arcId: string) => {
    if (window.confirm("Are you sure you want to delete this arc?")) {
      deleteArc(processId, arcId, currentUser.id, currentUser.role)
    }
  }

  const handleEditArc = (arc: Arc) => {
    setEditingArcId(arc.id)
    setFormData({
      sourceId: arc.sourceId,
      targetId: arc.targetId,
      condition: arc.condition || "",
    })
    setDialogOpen(true)
  }

  const getElementName = (id: string) => {
    const activity = process.activities.find((a) => a.id === id)
    if (activity) return `Activity: ${activity.name}`
    const gateway = process.gateways.find((g) => g.id === id)
    if (gateway) return `Gateway: ${gateway.type}`
    return "Unknown"
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Arcs (Connections)</h3>
        <PermissionGuard userRole={currentUser.role} requiredRole="editor">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>{editingArcId ? "Edit Arc" : "Add Arc"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingArcId ? "Edit Arc" : "Create Arc"}</DialogTitle>
                <DialogDescription>Connect activities and gateways in your process</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddArc} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">From (Source)</label>
                  <Select
                    value={formData.sourceId}
                    onValueChange={(value) => setFormData({ ...formData, sourceId: value })}
                    disabled={!!editingArcId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select source element" />
                    </SelectTrigger>
                    <SelectContent>
                      {elementOptions.map((opt) => (
                        <SelectItem key={opt.id} value={opt.id}>
                          {opt.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">To (Target)</label>
                  <Select
                    value={formData.targetId}
                    onValueChange={(value) => setFormData({ ...formData, targetId: value })}
                    disabled={!!editingArcId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select target element" />
                    </SelectTrigger>
                    <SelectContent>
                      {elementOptions.map((opt) => (
                        <SelectItem key={opt.id} value={opt.id}>
                          {opt.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Condition (Optional)</label>
                  <Input
                    placeholder="e.g., approved, rejected"
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingArcId ? "Update Arc" : "Create Arc"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {process.arcs.map((arc) => (
          <Card key={arc.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">
                    {getElementName(arc.sourceId)} → {getElementName(arc.targetId)}
                  </CardTitle>
                  {arc.condition && <CardDescription>Condition: {arc.condition}</CardDescription>}
                </div>
                <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditArc(arc)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteArc(arc.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </PermissionGuard>
              </div>
            </CardHeader>
          </Card>
        ))}

        {process.arcs.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">No arcs yet. Create activities and gateways first.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
