"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useStore } from "@/hooks/use-store"
import { useAuth } from "@/hooks/use-auth"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CompanyManagement } from "@/components/company-management"
import { CompanyDashboard } from "@/components/company-dashboard"
import { AuthSelector } from "@/components/auth-selector"
import { Button } from "@/components/ui/button"

export default function Home() {
  const router = useRouter()
  const { store } = useStore()
  const { currentUser, loading, logout } = useAuth()
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !currentUser) {
      router.push("/auth")
    }
  }, [loading, currentUser, router])

  if (loading || !currentUser) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-900">Cargando...</p>
        </div>
      </main>
    )
  }

  if (selectedCompanyId) {
    return <CompanyDashboard companyId={selectedCompanyId} onBack={() => setSelectedCompanyId(null)} />
  }

  const activeCompanies = store.companies.filter((c) => c.status === "active")

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Business Process Management System</h1>
          <div className="flex items-center gap-4">
            <AuthSelector />
            <Button variant="outline" onClick={logout}>
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4">
        {activeCompanies.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Bienvenido a BPM</h2>
            <p className="text-muted-foreground mb-8">Crea tu primera empresa para comenzar</p>
            <CompanyManagement />
          </div>
        ) : (
          <Tabs defaultValue="companies" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="companies">Mis Empresas</TabsTrigger>
              <TabsTrigger value="management">Gestionar</TabsTrigger>
            </TabsList>

            <TabsContent value="companies" className="mt-6">
              <div className="grid gap-4">
                {activeCompanies.map((company) => (
                  <div
                    key={company.id}
                    onClick={() => setSelectedCompanyId(company.id)}
                    className="p-6 bg-card rounded-lg border border-border cursor-pointer hover:border-primary hover:shadow-lg transition-all"
                  >
                    <h2 className="text-xl font-bold mb-2">{company.name}</h2>
                    <p className="text-sm text-muted-foreground">NIT: {company.nit}</p>
                    <p className="text-sm text-muted-foreground">Contacto: {company.contactEmail}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="management" className="mt-6">
              <CompanyManagement />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </main>
  )
}
