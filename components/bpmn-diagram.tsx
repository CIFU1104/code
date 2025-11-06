"use client"

import type React from "react"
import { useRef, useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { useProcessEditor } from "@/hooks/use-process-editor"

interface BpmnDiagramProps {
  processId: string
}

export function BpmnDiagram({ processId }: BpmnDiagramProps) {
  const { process, updateActivity } = useProcessEditor(processId)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if clicked on an activity
    for (const activity of process.activities) {
      if (
        x >= activity.position.x &&
        x <= activity.position.x + 80 &&
        y >= activity.position.y &&
        y <= activity.position.y + 60
      ) {
        setDraggedId(activity.id)
        setOffset({ x: x - activity.position.x, y: y - activity.position.y })
        setIsDragging(true)
        return
      }
    }

    // Check if clicked on a gateway
    for (const gateway of process.gateways) {
      const dx = x - (gateway.position.x + 20)
      const dy = y - (gateway.position.y + 20)
      if (Math.sqrt(dx * dx + dy * dy) < 25) {
        setDraggedId(gateway.id)
        setOffset({ x: dx, y: dy })
        setIsDragging(true)
        return
      }
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !draggedId) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left - offset.x
    const y = e.clientY - rect.top - offset.y

    const activity = process.activities.find((a) => a.id === draggedId)
    if (activity) {
      updateActivity(draggedId, { position: { x, y } })
    }

    const gateway = process.gateways.find((g) => g.id === draggedId)
    if (gateway) {
      gateway.position = { x, y }
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setDraggedId(null)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "#f0f0f0"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Draw arcs (connections)
    ctx.strokeStyle = "#333333"
    ctx.lineWidth = 2
    process.arcs.forEach((arc) => {
      const source =
        process.activities.find((a) => a.id === arc.sourceId) || process.gateways.find((g) => g.id === arc.sourceId)
      const target =
        process.activities.find((a) => a.id === arc.targetId) || process.gateways.find((g) => g.id === arc.targetId)

      if (source && target) {
        const sx = source.position.x + 40
        const sy = source.position.y + 30
        const tx = target.position.x + 40
        const ty = target.position.y + 30

        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(tx, ty)
        ctx.stroke()

        // Draw arrowhead
        const angle = Math.atan2(ty - sy, tx - sx)
        ctx.fillStyle = "#333333"
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(tx - 10 * Math.cos(angle - Math.PI / 6), ty - 10 * Math.sin(angle - Math.PI / 6))
        ctx.lineTo(tx - 10 * Math.cos(angle + Math.PI / 6), ty - 10 * Math.sin(angle + Math.PI / 6))
        ctx.closePath()
        ctx.fill()
      }
    })

    // Draw activities
    process.activities.forEach((activity) => {
      const x = activity.position.x
      const y = activity.position.y
      const width = 80
      const height = 60

      ctx.fillStyle = "#3b82f6"
      ctx.fillRect(x, y, width, height)

      ctx.strokeStyle = "#1e40af"
      ctx.lineWidth = 2
      ctx.strokeRect(x, y, width, height)

      ctx.fillStyle = "#ffffff"
      ctx.font = "bold 12px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const lines = activity.name.split(" ")
      lines.forEach((line, i) => {
        ctx.fillText(line, x + width / 2, y + height / 2 - 6 + i * 12)
      })
    })

    // Draw gateways
    process.gateways.forEach((gateway) => {
      const x = gateway.position.x
      const y = gateway.position.y
      const size = 40

      ctx.fillStyle = "#fbbf24"
      ctx.beginPath()
      ctx.moveTo(x + size, y + size / 2)
      ctx.lineTo(x + size / 2, y + size)
      ctx.lineTo(x, y + size / 2)
      ctx.lineTo(x + size / 2, y)
      ctx.closePath()
      ctx.fill()

      ctx.strokeStyle = "#d97706"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = "#ffffff"
      ctx.font = "bold 10px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      const symbol = gateway.type === "exclusive" ? "◊" : gateway.type === "parallel" ? "⊕" : "⊖"
      ctx.fillText(symbol, x + size / 2, y + size / 2)
    })
  }, [process])

  if (!process) return null

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">Process Diagram</h3>
        <p className="text-sm text-muted-foreground">Drag activities to rearrange</p>
      </div>
      <Card className="p-0 overflow-hidden border">
        <canvas
          ref={canvasRef}
          width={1000}
          height={600}
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="w-full border-t cursor-move bg-white"
        />
      </Card>
    </div>
  )
}
