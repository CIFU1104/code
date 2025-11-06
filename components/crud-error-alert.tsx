"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, X } from "lucide-react"

interface CrudErrorAlertProps {
  error: string | null
  onDismiss: () => void
}

export function CrudErrorAlert({ error, onDismiss }: CrudErrorAlertProps) {
  if (!error) return null

  return (
    <Alert variant="destructive" className="mb-4">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>{error}</span>
        <button onClick={onDismiss} className="ml-2">
          <X className="h-4 w-4" />
        </button>
      </AlertDescription>
    </Alert>
  )
}
