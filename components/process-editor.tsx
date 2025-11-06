"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useProcessEditor } from "@/hooks/use-process-editor"
import { ActivityManagement } from "./activity-management"
import { BpmnDiagram } from "./bpmn-diagram"
import { GatewayManagement } from "./gateway-management"
import { ArcManagement } from "./arc-management"
import { ChangelogViewer } from "./changelog-viewer"

interface ProcessEditorProps {
  processId: string
  onBack: () => void
}

export function ProcessEditor({ processId, onBack }: ProcessEditorProps) {
  const { process } = useProcessEditor(processId)
  const [activeTab, setActiveTab] = useState("diagram")

  if (!process) {
    return <div>Process not found</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">{process.name}</h2>
          <p className="text-sm text-muted-foreground">{process.description}</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="diagram">Diagram</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="gateways">Gateways</TabsTrigger>
          <TabsTrigger value="arcs">Arcs</TabsTrigger>
          <TabsTrigger value="changelog">History</TabsTrigger>
        </TabsList>

        <TabsContent value="diagram" className="mt-6">
          <BpmnDiagram processId={processId} />
        </TabsContent>

        <TabsContent value="activities" className="mt-6">
          <ActivityManagement processId={processId} />
        </TabsContent>

        <TabsContent value="gateways" className="mt-6">
          <GatewayManagement processId={processId} />
        </TabsContent>

        <TabsContent value="arcs" className="mt-6">
          <ArcManagement processId={processId} />
        </TabsContent>

        <TabsContent value="changelog" className="mt-6">
          <ChangelogViewer entityId={processId} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
