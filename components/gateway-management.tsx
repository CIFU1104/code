"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { useProcessEditor } from "@/hooks/use-process-editor"
import { useAuth } from "@/hooks/use-auth"
import { useCrud } from "@/hooks/use-crud"
import type { GatewayType, Gateway } from "@/lib/types"
import { useState } from "react"
import { Trash2, Edit2 } from "lucide-react"

interface GatewayManagementProps {
  processId: string
}

export function GatewayManagement({ processId }: GatewayManagementProps) {
  const { process, addGateway } = useProcessEditor(processId)
  const { currentUser } = useAuth()
  const { error, clearError, deleteGateway, updateGateway } = useCrud()
  const [selectedType, setSelectedType] = useState<GatewayType>("exclusive")
  const [editingGatewayId, setEditingGatewayId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  if (!process || !currentUser) return null

  const handleAddGateway = () => {
    const x = Math.random() * 400
    const y = Math.random() * 300
    addGateway(selectedType, x, y)
    setSelectedType("exclusive")
    setDialogOpen(false)
  }

  const handleEditGateway = (gateway: Gateway) => {
    setEditingGatewayId(gateway.id)
    setSelectedType(gateway.type)
    setDialogOpen(true)
  }

  const handleUpdateGateway = () => {
    if (editingGatewayId) {
      updateGateway(processId, editingGatewayId, { type: selectedType }, currentUser.id, currentUser.role)
      setEditingGatewayId(null)
      setDialogOpen(false)
    }
  }

  const handleDeleteGateway = (gatewayId: string) => {
    if (window.confirm("Are you sure you want to delete this gateway?")) {
      deleteGateway(processId, gatewayId, currentUser.id, currentUser.role)
    }
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Gateways (Decision Points)</h3>
        <PermissionGuard userRole={currentUser.role} requiredRole="editor">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>{editingGatewayId ? "Edit Gateway" : "Add Gateway"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingGatewayId ? "Edit Gateway" : "Add Gateway"}</DialogTitle>
                <DialogDescription>Create or modify a decision point in your process</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Gateway Type</label>
                  <Select value={selectedType} onValueChange={(value) => setSelectedType(value as GatewayType)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exclusive">Exclusive (XOR)</SelectItem>
                      <SelectItem value="parallel">Parallel (AND)</SelectItem>
                      <SelectItem value="inclusive">Inclusive (OR)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-2">
                    {selectedType === "exclusive" && "Only one outgoing path will be taken"}
                    {selectedType === "parallel" && "All outgoing paths will be taken simultaneously"}
                    {selectedType === "inclusive" && "One or more outgoing paths will be taken"}
                  </p>
                </div>
                <div className="flex gap-2 justify-end pt-4">
                  {editingGatewayId ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setDialogOpen(false)
                          setEditingGatewayId(null)
                        }}
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleUpdateGateway}>Update Gateway</Button>
                    </>
                  ) : (
                    <Button onClick={handleAddGateway}>Add Gateway</Button>
                  )}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {process.gateways.map((gateway) => (
          <Card key={gateway.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg capitalize">{gateway.type} Gateway</CardTitle>
                  <CardDescription>Decision Point</CardDescription>
                </div>
                <PermissionGuard userRole={currentUser.role} requiredRole="editor">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditGateway(gateway)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteGateway(gateway.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </PermissionGuard>
              </div>
            </CardHeader>
          </Card>
        ))}

        {process.gateways.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">No gateways yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
