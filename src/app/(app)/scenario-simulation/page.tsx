import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ModeShiftingSimulator } from "@/components/scenario-simulation/mode-shifting-simulator";
import { ConsolidationSimulator } from "@/components/scenario-simulation/consolidation-simulator";
import { Icons } from "@/components/icons";

export default function ScenarioSimulationPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Scenario Simulation</h1>
                <p className="text-muted-foreground">
                    Assess the impact of strategic changes on your carbon emissions.
                </p>
            </div>
            
            <Tabs defaultValue="mode-shifting" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="mode-shifting">
                        <Icons.Simulation className="mr-2" />
                        Mode Shifting
                    </TabsTrigger>
                    <TabsTrigger value="consolidation">
                         <Icons.Package className="mr-2" />
                        Shipment Consolidation
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="mode-shifting" className="mt-6">
                    <ModeShiftingSimulator />
                </TabsContent>
                <TabsContent value="consolidation" className="mt-6">
                    <ConsolidationSimulator />
                </TabsContent>
            </Tabs>

        </div>
    )
}
