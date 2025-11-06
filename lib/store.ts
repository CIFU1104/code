// Simple in-memory store - will be replaced with Supabase later
import type { Company, User, Process, ProcessRole, ChangeLog } from "./types"

interface Store {
  companies: Company[]
  users: User[]
  processes: Process[]
  roles: ProcessRole[]
  changeLogs: ChangeLog[]
}

export const generateId = () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

export const addChangeLog = (
  entityId: string,
  entityType: ChangeLog["entityType"],
  action: ChangeLog["action"],
  userId: string,
  changes: Record<string, any>,
) => {
  store.changeLogs.push({
    id: generateId(),
    entityId,
    entityType,
    action,
    userId,
    changes,
    createdAt: new Date(),
  })
}

const demoCompanyId = generateId()
const demoAdminUserId = generateId()
const demoEditorUserId = generateId()
const demoReadOnlyUserId = generateId()

export const store: Store = {
  companies: [
    {
      id: demoCompanyId,
      name: "Demo Company",
      nit: "123456789",
      contactEmail: "admin@democompany.com",
      createdAt: new Date(),
      status: "active",
    },
  ],
  users: [
    {
      id: demoAdminUserId,
      email: "admin@democompany.com",
      companyId: demoCompanyId,
      role: "admin",
      isAdmin: true,
      createdAt: new Date(),
      status: "active",
    },
    {
      id: demoEditorUserId,
      email: "editor@democompany.com",
      companyId: demoCompanyId,
      role: "editor",
      isAdmin: false,
      createdAt: new Date(),
      status: "active",
    },
    {
      id: demoReadOnlyUserId,
      email: "viewer@democompany.com",
      companyId: demoCompanyId,
      role: "readonly",
      isAdmin: false,
      createdAt: new Date(),
      status: "active",
    },
  ],
  processes: [],
  roles: [],
  changeLogs: [],
}

export const softDeleteEntity = (
  entityType: "process" | "company" | "user",
  entityId: string,
  userId: string,
): boolean => {
  if (entityType === "process") {
    const process = store.processes.find((p) => p.id === entityId)
    if (process) {
      process.status = "inactive"
      addChangeLog(entityId, "process", "update", userId, { status: "inactive" })
      return true
    }
  } else if (entityType === "company") {
    const company = store.companies.find((c) => c.id === entityId)
    if (company) {
      company.status = "inactive"
      addChangeLog(entityId, "company", "update", userId, { status: "inactive" })
      return true
    }
  } else if (entityType === "user") {
    const user = store.users.find((u) => u.id === entityId)
    if (user) {
      user.status = "inactive"
      addChangeLog(entityId, "user", "update", userId, { status: "inactive" })
      return true
    }
  }
  return false
}
