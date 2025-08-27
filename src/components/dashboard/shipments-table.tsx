import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Icons } from "@/components/icons"
import { mockShipments } from "@/lib/mock-data"
import type { Shipment } from "@/lib/types"
import { cn } from "@/lib/utils"

const ModeIcon = ({ mode, className }: { mode: Shipment["mode"], className?: string }) => {
    const Icon = {
        Air: Icons.Plane,
        Sea: Icons.Ship,
        Truck: Icons.Truck,
        Rail: Icons.Rail,
    }[mode];
    return <Icon className={cn("h-4 w-4", className)} />;
};

const StatusBadge = ({ status }: { status: Shipment["status"] }) => {
    const variant = {
        Delivered: "default",
        'In Transit': "secondary",
        Delayed: "destructive",
    }[status] as "default" | "secondary" | "destructive";

    return <Badge variant={variant}>{status}</Badge>
}

export function ShipmentsTable() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Shipments</CardTitle>
                <CardDescription>A list of the most recent shipments and their emissions data.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Shipment ID</TableHead>
                                <TableHead>Route</TableHead>
                                <TableHead className="text-center">Mode</TableHead>
                                <TableHead>Carrier</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Emissions (kg CO₂e)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockShipments.slice(0, 7).map((shipment) => (
                                <TableRow key={shipment.id} className={cn(shipment.emissionsKg > 5000 && "bg-destructive/10 hover:bg-destructive/20")}>
                                    <TableCell className="font-medium">{shipment.id}</TableCell>
                                    <TableCell>{shipment.origin} → {shipment.destination}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="inline-flex items-center gap-2">
                                            <ModeIcon mode={shipment.mode} />
                                            <span className="hidden sm:inline">{shipment.mode}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{shipment.carrier}</TableCell>
                                    <TableCell><StatusBadge status={shipment.status} /></TableCell>
                                    <TableCell className="text-right font-medium">
                                        {shipment.emissionsKg.toLocaleString()}
                                        {shipment.emissionsKg > 5000 && <Badge variant="destructive" className="ml-2">Hotspot</Badge>}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
