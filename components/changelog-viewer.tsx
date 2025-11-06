"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/hooks/use-store"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface ChangelogViewerProps {
  entityId?: string
  limit?: number
}

export function ChangelogViewer({ entityId, limit = 20 }: ChangelogViewerProps) {
  const { store } = useStore()

  const logs = [...store.changeLogs]
    .filter((log) => !entityId || log.entityId === entityId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit)

  if (logs.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground">No changes recorded</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Change History</CardTitle>
          <CardDescription>Recent modifications and activities</CardDescription>
        </CardHeader>
      </Card>

      <div className="space-y-3">
        {logs.map((log) => (
          <Card key={log.id} className="border-l-4 border-l-primary">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium capitalize">
                    {log.action} {log.entityType}
                  </p>
                  <p className="text-sm text-muted-foreground">Entity ID: {log.entityId}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {format(log.createdAt, "MMM dd, yyyy HH:mm", { locale: es })}
                </span>
              </div>

              {Object.keys(log.changes).length > 0 && (
                <div className="mt-3 p-3 bg-secondary rounded text-sm">
                  <p className="font-medium mb-2">Changes:</p>
                  <pre className="text-xs overflow-auto max-h-32">{JSON.stringify(log.changes, null, 2)}</pre>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
