"use client"

import { useState } from "react"
import { useStore } from "@/hooks/use-store"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { AuthSelector } from "@/components/auth-selector"
import { UserManagement } from "./user-management"
import { ProcessManagement } from "./process-management"
import { RoleManagement } from "./role-management"
import { ChangelogViewer } from "./changelog-viewer"

interface CompanyDashboardProps {
  companyId: string
  onBack?: () => void
}

export function CompanyDashboard({ companyId, onBack }: CompanyDashboardProps) {
  const { store } = useStore()
  const [activeTab, setActiveTab] = useState("processes")

  const company = store.companies.find((c) => c.id === companyId)

  if (!company) {
    return <div>Company not found</div>
  }

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      window.history.back()
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{company.name}</h1>
              <p className="text-muted-foreground">NIT: {company.nit}</p>
            </div>
            <div className="flex items-center gap-4">
              <AuthSelector />
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="processes">Processes</TabsTrigger>
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="changelog">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="processes" className="mt-6">
            <ProcessManagement companyId={companyId} />
          </TabsContent>

          <TabsContent value="roles" className="mt-6">
            <RoleManagement companyId={companyId} />
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <UserManagement companyId={companyId} />
          </TabsContent>

          <TabsContent value="changelog" className="mt-6">
            <ChangelogViewer />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
