"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { store, generateId } from "@/lib/store"
import { LoginForm } from "@/components/login-form"
import { RegisterForm } from "@/components/register-form"
import type { User } from "@/lib/types"

export default function AuthPage() {
  const router = useRouter()
  const [authMode, setAuthMode] = useState<"login" | "register">("login")

  // Check if already logged in
  useEffect(() => {
    const loggedInUser = localStorage.getItem("currentUserId")
    if (loggedInUser) {
      const user = store.users.find((u) => u.id === loggedInUser)
      if (user && user.status === "active") {
        router.push("/")
      } else {
        localStorage.removeItem("currentUserId")
      }
    }
  }, [router])

  const handleLoginSuccess = (user: User) => {
    localStorage.setItem("currentUserId", user.id)
    router.push("/")
  }

  const handleRegisterSuccess = (user: User) => {
    localStorage.setItem("currentUserId", user.id)
    router.push("/")
  }

  const handleCreateUser = (email: string, companyId: string, role: "admin" | "editor" | "readonly"): User => {
    const newUser: User = {
      id: generateId(),
      email,
      companyId,
      role,
      isAdmin: role === "admin",
      createdAt: new Date(),
      status: "active",
    }
    store.users.push(newUser)
    return newUser
  }

  const activeCompanies = store.companies.filter((c) => c.status === "active")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">BPM System</h1>
          <p className="text-muted-foreground">Sistema de Gestión de Procesos Empresariales</p>
        </div>

        {authMode === "login" ? (
          <LoginForm
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthMode("register")}
            users={store.users}
          />
        ) : (
          <RegisterForm
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthMode("login")}
            companies={activeCompanies}
            onCreateUser={handleCreateUser}
          />
        )}
      </div>
    </div>
  )
}
