"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export function CrudSummary() {
  const features = [
    {
      category: "Gestión de Empresas",
      items: [
        { name: "HU-01: Crear empresa", status: "Implementado" },
        { name: "Leer empresas", status: "Implementado" },
        { name: "Actualizar empresa", status: "Implementado" },
        { name: "Eliminar empresa (soft delete)", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Usuarios",
      items: [
        { name: "HU-02: Crear usuario", status: "Implementado" },
        { name: "Leer usuarios", status: "Implementado" },
        { name: "Actualizar rol de usuario", status: "Implementado" },
        { name: "Eliminar usuario (soft delete)", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Procesos",
      items: [
        { name: "HU-04: Crear proceso", status: "Implementado" },
        { name: "HU-07: Leer procesos con filtros", status: "Implementado" },
        { name: "HU-05: Actualizar proceso", status: "Implementado" },
        { name: "HU-06: Eliminar proceso (soft delete)", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Actividades",
      items: [
        { name: "HU-08: Crear actividad", status: "Implementado" },
        { name: "Leer actividades", status: "Implementado" },
        { name: "HU-09: Actualizar actividad", status: "Implementado" },
        { name: "HU-10: Eliminar actividad", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Arcos",
      items: [
        { name: "HU-11: Crear arco", status: "Implementado" },
        { name: "Leer arcos", status: "Implementado" },
        { name: "HU-12: Actualizar arco", status: "Implementado" },
        { name: "HU-13: Eliminar arco", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Gateways",
      items: [
        { name: "HU-14: Crear gateway", status: "Implementado" },
        { name: "Leer gateways", status: "Implementado" },
        { name: "HU-15: Actualizar gateway", status: "Implementado" },
        { name: "HU-16: Eliminar gateway", status: "Implementado" },
      ],
    },
    {
      category: "Gestión de Roles de Proceso",
      items: [
        { name: "HU-17: Crear rol", status: "Implementado" },
        { name: "HU-20: Leer roles", status: "Implementado" },
        { name: "HU-18: Actualizar rol", status: "Implementado" },
        { name: "HU-19: Eliminar rol (con validación)", status: "Implementado" },
      ],
    },
    {
      category: "Características Avanzadas",
      items: [
        { name: "Control RBAC (Admin/Editor/ReadOnly)", status: "Implementado" },
        { name: "Historial de cambios (ChangeLog)", status: "Implementado" },
        { name: "Soft delete (sin borrado físico)", status: "Implementado" },
        { name: "Validación de permisos en operaciones", status: "Implementado" },
        { name: "Diagrama BPMN visual", status: "Implementado" },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sistema CRUD Completo - Estado de Implementación</CardTitle>
          <CardDescription>Todas las funcionalidades solicitadas han sido implementadas</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6">
        {features.map((category) => (
          <Card key={category.category}>
            <CardHeader>
              <CardTitle className="text-lg">{category.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {category.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <span className="text-sm">{item.name}</span>
                    <Badge className="flex items-center gap-1 bg-green-600 hover:bg-green-700">
                      <CheckCircle2 className="h-3 w-3" />
                      {item.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
