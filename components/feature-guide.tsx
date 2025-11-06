"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function FeatureGuide() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Guía de Funcionalidades</CardTitle>
          <CardDescription>Cómo usar el sistema CRUD completo</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="auth" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="auth">Autenticación</TabsTrigger>
          <TabsTrigger value="companies">Empresas</TabsTrigger>
          <TabsTrigger value="processes">Procesos</TabsTrigger>
          <TabsTrigger value="elements">Elementos</TabsTrigger>
          <TabsTrigger value="permissions">Permisos</TabsTrigger>
        </TabsList>

        <TabsContent value="auth" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sistema de Autenticación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Cambiar Usuario Actual</p>
                <p className="text-sm text-muted-foreground">
                  Usa el selector desplegable en la esquina superior derecha (AuthSelector) para cambiar de usuario y
                  ver la plataforma desde diferentes perspectivas.
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Roles de Usuario</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>
                    <strong>Admin:</strong> Acceso total a crear, editar y eliminar
                  </li>
                  <li>
                    <strong>Editor:</strong> Puede crear, editar y leer. Sin acceso a gestión de usuarios
                  </li>
                  <li>
                    <strong>ReadOnly:</strong> Solo lectura de todos los elementos
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="companies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Gestión de Empresas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Crear Empresa (HU-01)</p>
                <p className="text-sm text-muted-foreground">
                  Los administradores pueden crear nuevas empresas registrando nombre, NIT y correo de contacto. Se crea
                  automáticamente un usuario administrador.
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Actualizar/Eliminar</p>
                <p className="text-sm text-muted-foreground">
                  Solo administradores pueden actualizar información o eliminar empresas. Las eliminaciones son soft
                  delete (cambian a estado "inactivo").
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="processes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Gestión de Procesos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Crear Proceso (HU-04)</p>
                <p className="text-sm text-muted-foreground">
                  Los editores pueden crear procesos con nombre, descripción y categoría. Los procesos comienzan en
                  estado "borrador".
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Estados de Proceso</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>
                    <strong>Draft:</strong> Proceso en desarrollo
                  </li>
                  <li>
                    <strong>Published:</strong> Proceso activo y disponible
                  </li>
                  <li>
                    <strong>Archived:</strong> Proceso archivado
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-2">Editar Proceso (HU-05)</p>
                <p className="text-sm text-muted-foreground">
                  Los cambios se registran automáticamente en el historial de cambios para auditoría.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="elements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Elementos del Proceso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Actividades (HU-08, HU-09, HU-10)</p>
                <p className="text-sm text-muted-foreground">
                  Crear, editar y eliminar actividades dentro de un proceso. Cada actividad puede tener un rol
                  responsable asignado.
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Gateways (HU-14, HU-15, HU-16)</p>
                <p className="text-sm text-muted-foreground">
                  Puntos de decisión que pueden ser exclusivos (XOR), paralelos (AND) o inclusivos (OR).
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Arcos (HU-11, HU-12, HU-13)</p>
                <p className="text-sm text-muted-foreground">
                  Conexiones entre actividades y gateways. Pueden tener condiciones opcionales (ej: "aprobado",
                  "rechazado").
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Roles de Proceso (HU-17, HU-18, HU-19, HU-20)</p>
                <p className="text-sm text-muted-foreground">
                  Crear roles reutilizables en toda la empresa. No se pueden eliminar si están asignados a alguna
                  actividad.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Sistema de Permisos (RBAC)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium mb-2">Control Basado en Roles</p>
                <p className="text-sm text-muted-foreground">
                  Cada operación CRUD valida automáticamente si el usuario tiene permisos. Los elementos se ocultan o
                  deshabilitan según el rol.
                </p>
              </div>
              <div>
                <p className="font-medium mb-2">Validaciones Especiales</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>No se puede eliminar un rol si está asignado a actividades</li>
                  <li>Los usuarios no pueden eliminarse a sí mismos</li>
                  <li>Las confirmaciones se solicitan antes de eliminar entidades</li>
                  <li>Solo soft delete: los registros nunca se borran físicamente</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
