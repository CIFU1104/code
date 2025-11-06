// Business Process Management Types
export type UserRole = "admin" | "editor" | "readonly"
export type ProcessStatus = "draft" | "published" | "archived" | "inactive"
export type CompanyStatus = "active" | "inactive"
export type UserStatus = "active" | "inactive"
export type ActivityType = "task" | "event" | "subprocess"
export type GatewayType = "exclusive" | "parallel" | "inclusive"

export interface Company {
  id: string
  name: string
  nit: string
  contactEmail: string
  createdAt: Date
  status: CompanyStatus
}

export interface User {
  id: string
  email: string
  companyId: string
  role: UserRole
  createdAt: Date
  isAdmin: boolean
  status: UserStatus
}

export interface ProcessRole {
  id: string
  companyId: string
  name: string
  description: string
  createdAt: Date
}

export interface Activity {
  id: string
  processId: string
  name: string
  type: ActivityType
  description: string
  roleId: string | null
  position: { x: number; y: number }
  createdAt: Date
}

export interface Arc {
  id: string
  processId: string
  sourceId: string
  targetId: string
  condition?: string
  createdAt: Date
}

export interface Gateway {
  id: string
  processId: string
  type: GatewayType
  position: { x: number; y: number }
  createdAt: Date
}

export interface Process {
  id: string
  companyId: string
  name: string
  description: string
  category: string
  status: ProcessStatus
  version: number
  activities: Activity[]
  arcs: Arc[]
  gateways: Gateway[]
  createdAt: Date
  updatedAt: Date
}

export interface ChangeLog {
  id: string
  entityId: string
  entityType: "process" | "activity" | "arc" | "gateway" | "role" | "company" | "user"
  action: "create" | "update" | "delete"
  userId: string
  changes: Record<string, any>
  createdAt: Date
}
