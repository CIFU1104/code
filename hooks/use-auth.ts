"use client"

import { useState, useEffect } from "react"
import type { User } from "@/lib/types"
import { store } from "@/lib/store"

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check localStorage first
    const loggedInUserId = localStorage.getItem("currentUserId")
    if (loggedInUserId) {
      const user = store.users.find((u) => u.id === loggedInUserId && u.status === "active")
      if (user) {
        setCurrentUser(user)
        setLoading(false)
        return
      } else {
        localStorage.removeItem("currentUserId")
      }
    }

    // If no valid logged-in user, set loading to false
    setLoading(false)
  }, [])

  const loginAsUser = (userId: string) => {
    const user = store.users.find((u) => u.id === userId && u.status === "active")
    if (user) {
      setCurrentUser(user)
      localStorage.setItem("currentUserId", user.id)
    }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem("currentUserId")
  }

  return {
    currentUser,
    loading,
    loginAsUser,
    logout,
  }
}
