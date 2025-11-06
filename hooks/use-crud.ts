"use client"

import { useCallback, useState } from "react"
import type { Activity, Arc, Gateway, Process, ProcessRole, User, Company } from "@/lib/types"
import { store, generateId, addChangeLog, softDeleteEntity } from "@/lib/store"
import { useStoreContext } from "@/lib/store-context"

// Check if user has permission to perform action
const canPerformAction = (userRole: string, action: "read" | "create" | "update" | "delete"): boolean => {
  if (userRole === "admin") return true
  if (userRole === "editor" && (action === "read" || action === "create" || action === "update")) return true
  if (userRole === "readonly" && action === "read") return true
  return false
}

export const useCrud = () => {
  const [error, setError] = useState<string | null>(null)
  const { refreshStore } = useStoreContext()

  const updateCompany = useCallback(
    (companyId: string, updates: Partial<Company>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update companies")
        return null
      }

      const company = store.companies.find((c) => c.id === companyId)
      if (!company) {
        setError("Company not found")
        return null
      }

      Object.assign(company, updates)
      addChangeLog(companyId, "company", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return company
    },
    [refreshStore],
  )

  const deleteCompany = useCallback(
    (companyId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete companies")
        return false
      }

      if (softDeleteEntity("company", companyId, currentUserId)) {
        setError(null)
        refreshStore()
        return true
      }
      setError("Company not found")
      return false
    },
    [refreshStore],
  )

  const deleteUser = useCallback(
    (userId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete users")
        return false
      }

      if (softDeleteEntity("user", userId, currentUserId)) {
        setError(null)
        refreshStore()
        return true
      }
      setError("User not found")
      return false
    },
    [refreshStore],
  )

  const updateUser = useCallback(
    (userId: string, updates: Partial<User>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update users")
        return null
      }

      const user = store.users.find((u) => u.id === userId)
      if (!user) {
        setError("User not found")
        return null
      }

      Object.assign(user, updates)
      addChangeLog(userId, "user", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return user
    },
    [refreshStore],
  )

  const updateProcess = useCallback(
    (processId: string, updates: Partial<Process>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update processes")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      Object.assign(process, { ...updates, updatedAt: new Date() })
      addChangeLog(processId, "process", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return process
    },
    [refreshStore],
  )

  const deleteProcess = useCallback(
    (processId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete processes")
        return false
      }

      if (softDeleteEntity("process", processId, currentUserId)) {
        setError(null)
        refreshStore()
        return true
      }
      setError("Process not found")
      return false
    },
    [refreshStore],
  )

  const createActivity = useCallback(
    (processId: string, activity: Omit<Activity, "id" | "createdAt">, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "create")) {
        setError("Permission denied: You cannot create activities")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const newActivity: Activity = {
        ...activity,
        id: generateId(),
        createdAt: new Date(),
      }

      process.activities.push(newActivity)
      addChangeLog(newActivity.id, "activity", "create", currentUserId, newActivity)
      setError(null)
      refreshStore()
      return newActivity
    },
    [refreshStore],
  )

  const updateActivity = useCallback(
    (processId: string, activityId: string, updates: Partial<Activity>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update activities")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const activity = process.activities.find((a) => a.id === activityId)
      if (!activity) {
        setError("Activity not found")
        return null
      }

      Object.assign(activity, updates)
      addChangeLog(activityId, "activity", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return activity
    },
    [refreshStore],
  )

  const deleteActivity = useCallback(
    (processId: string, activityId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete activities")
        return false
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return false
      }

      const index = process.activities.findIndex((a) => a.id === activityId)
      if (index === -1) {
        setError("Activity not found")
        return false
      }

      process.activities.splice(index, 1)
      addChangeLog(activityId, "activity", "delete", currentUserId, {})
      setError(null)
      refreshStore()
      return true
    },
    [refreshStore],
  )

  const createArc = useCallback(
    (processId: string, arc: Omit<Arc, "id" | "createdAt">, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "create")) {
        setError("Permission denied: You cannot create arcs")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const newArc: Arc = {
        ...arc,
        id: generateId(),
        createdAt: new Date(),
      }

      process.arcs.push(newArc)
      addChangeLog(newArc.id, "arc", "create", currentUserId, newArc)
      setError(null)
      refreshStore()
      return newArc
    },
    [refreshStore],
  )

  const updateArc = useCallback(
    (processId: string, arcId: string, updates: Partial<Arc>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update arcs")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const arc = process.arcs.find((a) => a.id === arcId)
      if (!arc) {
        setError("Arc not found")
        return null
      }

      Object.assign(arc, updates)
      addChangeLog(arcId, "arc", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return arc
    },
    [refreshStore],
  )

  const deleteArc = useCallback(
    (processId: string, arcId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete arcs")
        return false
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return false
      }

      const index = process.arcs.findIndex((a) => a.id === arcId)
      if (index === -1) {
        setError("Arc not found")
        return false
      }

      process.arcs.splice(index, 1)
      addChangeLog(arcId, "arc", "delete", currentUserId, {})
      setError(null)
      refreshStore()
      return true
    },
    [refreshStore],
  )

  const createGateway = useCallback(
    (processId: string, gateway: Omit<Gateway, "id" | "createdAt">, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "create")) {
        setError("Permission denied: You cannot create gateways")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const newGateway: Gateway = {
        ...gateway,
        id: generateId(),
        createdAt: new Date(),
      }

      process.gateways.push(newGateway)
      addChangeLog(newGateway.id, "gateway", "create", currentUserId, newGateway)
      setError(null)
      refreshStore()
      return newGateway
    },
    [refreshStore],
  )

  const updateGateway = useCallback(
    (processId: string, gatewayId: string, updates: Partial<Gateway>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update gateways")
        return null
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return null
      }

      const gateway = process.gateways.find((g) => g.id === gatewayId)
      if (!gateway) {
        setError("Gateway not found")
        return null
      }

      Object.assign(gateway, updates)
      addChangeLog(gatewayId, "gateway", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return gateway
    },
    [refreshStore],
  )

  const deleteGateway = useCallback(
    (processId: string, gatewayId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete gateways")
        return false
      }

      const process = store.processes.find((p) => p.id === processId)
      if (!process) {
        setError("Process not found")
        return false
      }

      const index = process.gateways.findIndex((g) => g.id === gatewayId)
      if (index === -1) {
        setError("Gateway not found")
        return false
      }

      process.gateways.splice(index, 1)
      addChangeLog(gatewayId, "gateway", "delete", currentUserId, {})
      setError(null)
      refreshStore()
      return true
    },
    [refreshStore],
  )

  const updateRole = useCallback(
    (roleId: string, updates: Partial<ProcessRole>, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "update")) {
        setError("Permission denied: You cannot update roles")
        return null
      }

      const role = store.roles.find((r) => r.id === roleId)
      if (!role) {
        setError("Role not found")
        return null
      }

      Object.assign(role, updates)
      addChangeLog(roleId, "role", "update", currentUserId, updates)
      setError(null)
      refreshStore()
      return role
    },
    [refreshStore],
  )

  const deleteRole = useCallback(
    (roleId: string, currentUserId: string, userRole: string) => {
      if (!canPerformAction(userRole, "delete")) {
        setError("Permission denied: You cannot delete roles")
        return false
      }

      const isRoleInUse = store.processes.some((process) =>
        process.activities.some((activity) => activity.roleId === roleId),
      )

      if (isRoleInUse) {
        setError("Cannot delete role: it is assigned to one or more activities")
        return false
      }

      const index = store.roles.findIndex((r) => r.id === roleId)
      if (index === -1) {
        setError("Role not found")
        return false
      }

      store.roles.splice(index, 1)
      addChangeLog(roleId, "role", "delete", currentUserId, {})
      setError(null)
      refreshStore()
      return true
    },
    [refreshStore],
  )

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    error,
    clearError,
    updateCompany,
    deleteCompany,
    deleteUser,
    updateUser,
    updateProcess,
    deleteProcess,
    createActivity,
    updateActivity,
    deleteActivity,
    createArc,
    updateArc,
    deleteArc,
    createGateway,
    updateGateway,
    deleteGateway,
    updateRole,
    deleteRole,
  }
}
