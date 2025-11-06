"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Company, User } from "@/lib/types"

interface RegisterFormProps {
  onRegisterSuccess: (user: User) => void
  onSwitchToLogin: () => void
  companies: Company[]
  onCreateUser: (email: string, companyId: string, role: "admin" | "editor" | "readonly") => User
}

export function RegisterForm({ onRegisterSuccess, onSwitchToLogin, companies, onCreateUser }: RegisterFormProps) {
  const [email, setEmail] = useState("")
  const [selectedCompanyId, setSelectedCompanyId] = useState("")
  const [role, setRole] = useState<"editor" | "readonly">("editor")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Validate
    if (!email || !selectedCompanyId || !role) {
      setError("Por favor completa todos los campos")
      setLoading(false)
      return
    }

    // Check if email already exists
    const existingUser = (window as any).__store?.users?.find((u: User) => u.email === email)
    if (existingUser) {
      setError("Este email ya está registrado")
      setLoading(false)
      return
    }

    // Simulate registration delay
    setTimeout(() => {
      try {
        const newUser = onCreateUser(email, selectedCompanyId, role)
        onRegisterSuccess(newUser)
      } catch (err) {
        setError("Error al crear la cuenta. Intenta de nuevo.")
      }
      setLoading(false)
    }, 500)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Crear Cuenta</CardTitle>
        <CardDescription>Regístrate en el sistema BPM</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleRegister} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Empresa</label>
            <Select value={selectedCompanyId} onValueChange={setSelectedCompanyId} disabled={loading}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una empresa" />
              </SelectTrigger>
              <SelectContent>
                {companies.map((company) => (
                  <SelectItem key={company.id} value={company.id}>
                    {company.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Rol</label>
            <Select value={role} onValueChange={(value: any) => setRole(value)} disabled={loading}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="editor">Editor (Crear y editar procesos)</SelectItem>
                <SelectItem value="readonly">Solo lectura (Ver procesos)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Registrando..." : "Crear Cuenta"}
          </Button>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <button type="button" onClick={onSwitchToLogin} className="text-primary hover:underline font-medium">
                Inicia sesión aquí
              </button>
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
