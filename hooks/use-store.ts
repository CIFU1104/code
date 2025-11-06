"use client"

import { useCallback, useState, useEffect } from "react"
import type { Company, User, Process, ProcessRole } from "@/lib/types"
import { store, generateId, addChangeLog } from "@/lib/store"

export const useStore = () => {
  const [state, setState] = useState<typeof store | null>(null)

  useEffect(() => {
    setState(store)
  }, [])

  const createCompany = useCallback((name: string, nit: string, contactEmail: string, currentUserId: string) => {
    const company: Company = {
      id: generateId(),
      name,
      nit,
      contactEmail,
      createdAt: new Date(),
      status: "active",
    }

    store.companies.push(company)

    const adminUser: User = {
      id: generateId(),
      email: contactEmail,
      companyId: company.id,
      role: "admin",
      isAdmin: true,
      createdAt: new Date(),
      status: "active",
    }

    store.users.push(adminUser)
    addChangeLog(company.id, "process", "create", currentUserId, { company, adminUser })
    setState({ ...store })

    return company
  }, [])

  const createUser = useCallback((email: string, companyId: string, role: User["role"], currentUserId: string) => {
    const user: User = {
      id: generateId(),
      email,
      companyId,
      role,
      isAdmin: role === "admin",
      createdAt: new Date(),
      status: "active",
    }

    store.users.push(user)
    addChangeLog(user.id, "process", "create", currentUserId, { user })
    setState({ ...store })

    return user
  }, [])

  const updateUserRole = useCallback((userId: string, newRole: User["role"], currentUserId: string) => {
    const user = store.users.find((u) => u.id === userId)
    if (user) {
      const oldRole = user.role
      user.role = newRole
      user.isAdmin = newRole === "admin"
      addChangeLog(userId, "process", "update", currentUserId, { oldRole, newRole })
      setState({ ...store })
    }
  }, [])

  const createProcess = useCallback(
    (companyId: string, name: string, description: string, category: string, currentUserId: string) => {
      const process: Process = {
        id: generateId(),
        companyId,
        name,
        description,
        category,
        status: "draft",
        version: 1,
        activities: [],
        arcs: [],
        gateways: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      store.processes.push(process)
      addChangeLog(process.id, "process", "create", currentUserId, { process })
      setState({ ...store })

      return process
    },
    [],
  )

  const createProcessRole = useCallback(
    (companyId: string, name: string, description: string, currentUserId: string) => {
      const role: ProcessRole = {
        id: generateId(),
        companyId,
        name,
        description,
        createdAt: new Date(),
      }

      store.roles.push(role)
      addChangeLog(role.id, "role", "create", currentUserId, { role })
      setState({ ...store })

      return role
    },
    [],
  )

  return {
    store: state || store,
    createCompany,
    createUser,
    updateUserRole,
    createProcess,
    createProcessRole,
  }
}
