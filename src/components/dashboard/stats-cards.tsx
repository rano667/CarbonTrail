import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { Separator } from "../ui/separator"

const kpiData = [
    { title: "Total Emissions", value: "45,231 kg", icon: Icons.LineChart, description: "CO₂e last 30 days" },
    { title: "Total Shipments", value: "1,250", icon: Icons.Package, description: "+180 from last month" },
    { title: "Avg. Emissions", value: "36.18 kg", icon: Icons.Warehouse, description: "Per shipment, -2.5%" },
    { title: "Top Hotspot", value: "Air Freight", icon: Icons.Plane, description: "Highest emitting mode" },
]

export function StatsCards() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, index) => (
                <Card key={index} className="flex flex-col justify-between">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                        <kpi.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{kpi.value}</div>
                        <p className="text-xs text-muted-foreground">{kpi.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
