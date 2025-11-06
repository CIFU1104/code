"use client"

import { useCallback, useState } from "react"
import { store, generateId, addChangeLog } from "@/lib/store"
import type { Activity, Arc, Gateway } from "@/lib/types"

export const useProcessEditor = (processId: string) => {
  const [state, setState] = useState<typeof store | null>(null)

  const process = store.processes.find((p) => p.id === processId)

  const addActivity = useCallback(
    (name: string, type: Activity["type"], description: string, roleId: string | null, x: number, y: number) => {
      if (!process) return

      const activity: Activity = {
        id: generateId(),
        processId,
        name,
        type,
        description,
        roleId,
        position: { x, y },
        createdAt: new Date(),
      }

      process.activities.push(activity)
      addChangeLog(processId, "activity", "create", "current-user", { activity })
      setState({ ...store })

      return activity
    },
    [processId],
  )

  const updateActivity = useCallback(
    (activityId: string, updates: Partial<Activity>) => {
      if (!process) return

      const activity = process.activities.find((a) => a.id === activityId)
      if (activity) {
        const oldData = { ...activity }
        Object.assign(activity, updates)
        addChangeLog(activityId, "activity", "update", "current-user", { oldData, newData: activity })
        setState({ ...store })
      }
    },
    [processId],
  )

  const deleteActivity = useCallback(
    (activityId: string) => {
      if (!process) return

      process.activities = process.activities.filter((a) => a.id !== activityId)
      process.arcs = process.arcs.filter((arc) => arc.sourceId !== activityId && arc.targetId !== activityId)
      addChangeLog(activityId, "activity", "delete", "current-user", { activityId })
      setState({ ...store })
    },
    [processId],
  )

  const addArc = useCallback(
    (sourceId: string, targetId: string, condition?: string) => {
      if (!process) return

      const arc: Arc = {
        id: generateId(),
        processId,
        sourceId,
        targetId,
        condition,
        createdAt: new Date(),
      }

      process.arcs.push(arc)
      addChangeLog(processId, "arc", "create", "current-user", { arc })
      setState({ ...store })

      return arc
    },
    [processId],
  )

  const deleteArc = useCallback(
    (arcId: string) => {
      if (!process) return

      process.arcs = process.arcs.filter((a) => a.id !== arcId)
      addChangeLog(arcId, "arc", "delete", "current-user", { arcId })
      setState({ ...store })
    },
    [processId],
  )

  const addGateway = useCallback(
    (type: Gateway["type"], x: number, y: number) => {
      if (!process) return

      const gateway: Gateway = {
        id: generateId(),
        processId,
        type,
        position: { x, y },
        createdAt: new Date(),
      }

      process.gateways.push(gateway)
      addChangeLog(processId, "gateway", "create", "current-user", { gateway })
      setState({ ...store })

      return gateway
    },
    [processId],
  )

  const deleteGateway = useCallback(
    (gatewayId: string) => {
      if (!process) return

      process.gateways = process.gateways.filter((g) => g.id !== gatewayId)
      process.arcs = process.arcs.filter((arc) => arc.sourceId !== gatewayId && arc.targetId !== gatewayId)
      addChangeLog(gatewayId, "gateway", "delete", "current-user", { gatewayId })
      setState({ ...store })
    },
    [processId],
  )

  return {
    process,
    addActivity,
    updateActivity,
    deleteActivity,
    addArc,
    deleteArc,
    addGateway,
    deleteGateway,
  }
}
