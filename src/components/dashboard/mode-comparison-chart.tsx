"use client"

import { useState, useEffect } from "react"
import { Pie, PieChart, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartConfig } from "@/components/ui/chart"
import { Icons } from "@/components/icons"

const chartConfig = {
    Air: { label: "Air", color: "hsl(var(--chart-1))", icon: Icons.Plane },
    Sea: { label: "Sea", color: "hsl(var(--chart-2))", icon: Icons.Ship },
    Truck: { label: "Truck", color: "hsl(var(--chart-3))", icon: Icons.Truck },
    Rail: { label: "Rail", color: "hsl(var(--chart-4))", icon: Icons.Rail },
} satisfies ChartConfig

export function ModeComparisonChart() {
    const [chartData, setChartData] = useState<any[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const data = [
            { mode: "Air", emissions: Math.floor(Math.random() * 10000) + 5000, fill: "var(--color-Air)" },
            { mode: "Sea", emissions: Math.floor(Math.random() * 10000) + 8000, fill: "var(--color-Sea)" },
            { mode: "Truck", emissions: Math.floor(Math.random() * 10000) + 2000, fill: "var(--color-Truck)" },
            { mode: "Rail", emissions: Math.floor(Math.random() * 10000) + 3000, fill: "var(--color-Rail)" },
        ];
        setChartData(data);
    }, []);

    if (!isClient) {
      return null; // Or a loading skeleton
    }

    return (
        <Card className="flex flex-col h-full">
            <CardHeader>
                <CardTitle>Emissions by Mode</CardTitle>
                <CardDescription>Comparison of CO₂ emissions across transport modes.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                    <ResponsiveContainer>
                        <PieChart>
                            <ChartTooltip cursor={true} content={<ChartTooltipContent hideLabel />} />
                            <Pie data={chartData} dataKey="emissions" nameKey="mode" innerRadius={60} strokeWidth={5} />
                            <ChartLegend content={<ChartLegendContent nameKey="mode" />} />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
