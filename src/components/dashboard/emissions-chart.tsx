"use client"

import { useState, useEffect } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartTooltip, ChartTooltipContent, ChartContainer, ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  emissions: {
    label: "Emissions (kg CO₂e)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function EmissionsChart() {
  const [chartData, setChartData] = useState<any[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const data = [
      { month: "Jan", emissions: Math.floor(Math.random() * 5000) + 2000 },
      { month: "Feb", emissions: Math.floor(Math.random() * 5000) + 2000 },
      { month: "Mar", emissions: Math.floor(Math.random() * 5000) + 2000 },
      { month: "Apr", emissions: Math.floor(Math.random() * 5000) + 2000 },
      { month: "May", emissions: Math.floor(Math.random() * 5000) + 2000 },
      { month: "Jun", emissions: Math.floor(Math.random() * 5000) + 2000 },
    ];
    setChartData(data);
  }, []);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Emissions</CardTitle>
        <CardDescription>Total CO₂ emissions over the last 6 months.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={chartData} accessibilityLayer>
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="emissions" fill="var(--color-emissions)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
