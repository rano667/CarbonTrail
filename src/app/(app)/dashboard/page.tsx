import { StatsCards } from "@/components/dashboard/stats-cards";
import { EmissionsChart } from "@/components/dashboard/emissions-chart";
import { ModeComparisonChart } from "@/components/dashboard/mode-comparison-chart";
import { ShipmentsTable } from "@/components/dashboard/shipments-table";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your carbon emissions.
        </p>
      </div>
      <StatsCards />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <EmissionsChart />
        </div>
        <div className="lg:col-span-2">
          <ModeComparisonChart />
        </div>
      </div>
      <ShipmentsTable />
    </div>
  );
}
