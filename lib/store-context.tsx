"use client"

import type React from "react"
import { createContext, useContext, useCallback, useState } from "react"
import { store } from "@/lib/store"

type StoreContextType = {
  store: typeof store
  refreshStore: () => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [, setRefresh] = useState({})

  const refreshStore = useCallback(() => {
    setRefresh({})
  }, [])

  return <StoreContext.Provider value={{ store, refreshStore }}>{children}</StoreContext.Provider>
}

export function useStoreContext() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStoreContext must be used within StoreProvider")
  }
  return context
}
