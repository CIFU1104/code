"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/hooks/use-store"

interface CreateCompanyFormProps {
  onSuccess: (companyId: string) => void
}

export function CreateCompanyForm({ onSuccess }: CreateCompanyFormProps) {
  const { createCompany } = useStore()
  const [formData, setFormData] = useState({
    name: "",
    nit: "",
    contactEmail: "",
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const company = createCompany(
        formData.name,
        formData.nit,
        formData.contactEmail,
        "current-user", // placeholder - will be replaced with actual user
      )

      setFormData({ name: "", nit: "", contactEmail: "" })
      onSuccess(company.id)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create Company</CardTitle>
        <CardDescription>Register a new company and create an admin user</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Company Name</label>
            <Input
              placeholder="Acme Corporation"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">NIT</label>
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
              placeholder="admin@acme.com"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating..." : "Create Company"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
