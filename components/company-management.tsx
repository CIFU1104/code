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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Edit2, Trash2 } from "lucide-react"

export function CompanyManagement() {
  const { store, createCompany } = useStore()
  const { currentUser } = useAuth()
  const { error, clearError, updateCompany, deleteCompany } = useCrud()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    nit: "",
    contactEmail: "",
  })

  if (!currentUser) {
    return <div>Loading...</div>
  }

  const userCompanies = store.companies.filter((c) => c.status === "active")

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault()
    createCompany(formData.name, formData.nit, formData.contactEmail, currentUser.id)
    setFormData({ name: "", nit: "", contactEmail: "" })
    setDialogOpen(false)
  }

  const handleUpdateCompany = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCompanyId) {
      updateCompany(editingCompanyId, formData as any, currentUser.id, currentUser.role)
      setEditingCompanyId(null)
      setFormData({ name: "", nit: "", contactEmail: "" })
      setDialogOpen(false)
    }
  }

  const handleEditCompany = (companyId: string) => {
    const company = store.companies.find((c) => c.id === companyId)
    if (company) {
      setEditingCompanyId(companyId)
      setFormData({
        name: company.name,
        nit: company.nit,
        contactEmail: company.contactEmail,
      })
      setDialogOpen(true)
    }
  }

  const handleDeleteCompany = (companyId: string) => {
    if (window.confirm("Are you sure you want to delete this company? This action cannot be undone.")) {
      deleteCompany(companyId, currentUser.id, currentUser.role)
    }
  }

  return (
    <div className="space-y-6">
      <CrudErrorAlert error={error} onDismiss={clearError} />

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Companies</h2>
        <PermissionGuard userRole={currentUser.role} requiredRole="admin">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>{editingCompanyId ? "Edit Company" : "Create Company"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCompanyId ? "Edit Company" : "Create New Company"}</DialogTitle>
                <DialogDescription>
                  {editingCompanyId ? "Update company information" : "Register a new company"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={editingCompanyId ? handleUpdateCompany : handleCreateCompany} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Company Name</label>
                  <Input
                    placeholder="Acme Corp"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">NIT (Tax ID)</label>
                  <Input
                    placeholder="123456789"
                    value={formData.nit}
                    onChange={(e) => setFormData({ ...formData, nit: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Contact Email</label>
                  <Input
                    type="email"
                    placeholder="contact@company.com"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingCompanyId ? "Update Company" : "Create Company"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </PermissionGuard>
      </div>

      <div className="grid gap-4">
        {userCompanies.map((company) => (
          <Card key={company.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{company.name}</CardTitle>
                  <CardDescription>NIT: {company.nit}</CardDescription>
                </div>
                <PermissionGuard userRole={currentUser.role} requiredRole="admin">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditCompany(company.id)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteCompany(company.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </PermissionGuard>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Contact: {company.contactEmail}</p>
            </CardContent>
          </Card>
        ))}

        {userCompanies.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No companies yet</p>
              <PermissionGuard userRole={currentUser.role} requiredRole="admin">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Create your first company</Button>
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
