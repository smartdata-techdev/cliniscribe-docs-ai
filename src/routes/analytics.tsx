import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { aiUsageTrend, completionData, dailyTrend, missingFieldsDist } from "@/lib/mock-data";
import { StatCard } from "@/components/stat-card";
import { Activity, FileCheck2, Clock, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — CliniScribe Docs AI" }] }),
  component: AnalyticsPage,
});

const PIE_COLORS = ["var(--color-chart-1)", "var(--color-chart-4)", "var(--color-chart-5)"];

const doctorActivity = [
  { name: "Dr. Khan", notes: 42 },
  { name: "Dr. Lee", notes: 38 },
  { name: "Dr. Noor", notes: 31 },
  { name: "Dr. Salem", notes: 27 },
  { name: "Dr. Park", notes: 22 },
];

const monthly = [
  { m: "Jan", v: 480 }, { m: "Feb", v: 540 }, { m: "Mar", v: 610 },
  { m: "Apr", v: 720 }, { m: "May", v: 820 }, { m: "Jun", v: 910 },
];

function AnalyticsPage() {
  return (
    <AppShell>
      <PageHeader title="Analytics" description="Documentation, AI usage and quality metrics." />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Completion Rate" value="92%" icon={FileCheck2} tone="success" />
        <StatCard label="AI Usage" value="312" icon={Activity} tone="primary" delta="+18% MoM" />
        <StatCard label="Pending Reviews" value="44" icon={Clock} tone="warning" />
        <StatCard label="Weekly Growth" value="+12%" icon={TrendingUp} tone="success" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ChartCard title="Notes Generated (Weekly)">
          <AreaChart data={dailyTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="day" fontSize={12} stroke="var(--color-muted-foreground)" />
            <YAxis fontSize={12} stroke="var(--color-muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="notes" stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.2} />
          </AreaChart>
        </ChartCard>

        <ChartCard title="Documentation Completion">
          <PieChart>
            <Pie data={completionData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2}>
              {completionData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="AI Usage Trend">
          <BarChart data={aiUsageTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="week" fontSize={12} stroke="var(--color-muted-foreground)" />
            <YAxis fontSize={12} stroke="var(--color-muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="drafts" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="regenerations" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Missing Fields Distribution">
          <BarChart data={missingFieldsDist} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis type="number" fontSize={12} stroke="var(--color-muted-foreground)" />
            <YAxis dataKey="field" type="category" fontSize={12} stroke="var(--color-muted-foreground)" width={80} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="count" fill="var(--color-chart-4)" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Doctor Activity">
          <BarChart data={doctorActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" fontSize={12} stroke="var(--color-muted-foreground)" />
            <YAxis fontSize={12} stroke="var(--color-muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="notes" fill="var(--color-chart-3)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Monthly Trend">
          <LineChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="m" fontSize={12} stroke="var(--color-muted-foreground)" />
            <YAxis fontSize={12} stroke="var(--color-muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="v" stroke="var(--color-chart-1)" strokeWidth={2.5} dot={{ r: 4 }} />
          </LineChart>
        </ChartCard>
      </div>
    </AppShell>
  );
}

const tooltipStyle = {
  background: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
};

function ChartCard({ title, children }: { title: string; children: React.ReactElement }) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
