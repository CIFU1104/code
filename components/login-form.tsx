"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { User } from "@/lib/types"

interface LoginFormProps {
  onLoginSuccess: (user: User) => void
  onSwitchToRegister: () => void
  users: User[]
}

export function LoginForm({ onLoginSuccess, onSwitchToRegister, users }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Simulate login delay
    setTimeout(() => {
      const user = users.find((u) => u.email === email && u.status === "active")
      if (user) {
        onLoginSuccess(user)
      } else {
        setError("Email no encontrado o usuario inactivo")
      }
      setLoading(false)
    }, 500)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Iniciar Sesión</CardTitle>
        <CardDescription>Ingresa tu email para acceder al sistema BPM</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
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

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verificando..." : "Iniciar Sesión"}
          </Button>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              ¿No tienes cuenta?{" "}
              <button type="button" onClick={onSwitchToRegister} className="text-primary hover:underline font-medium">
                Regístrate aquí
              </button>
            </p>
          </div>

          {/* Demo accounts section */}
          <div className="pt-4 border-t">
            <p className="text-xs font-medium text-muted-foreground mb-2">Cuentas de demostración:</p>
            <div className="space-y-2">
              {users.slice(0, 3).map((user) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => {
                    setEmail(user.email)
                    setTimeout(() => onLoginSuccess(user), 100)
                  }}
                  className="w-full text-left text-xs p-2 rounded border border-border hover:bg-muted transition-colors"
                >
                  <div className="font-medium">{user.email}</div>
                  <div className="text-muted-foreground">Rol: {user.role}</div>
                </button>
              ))}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
