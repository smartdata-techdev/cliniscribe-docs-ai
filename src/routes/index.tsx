import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Stethoscope,
  FileText,
  CheckCircle2,
  Clock,
  ClipboardCheck,
  AlertTriangle,
  UserCheck,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  dailyTrend,
  aiUsageTrend,
  completionData,
  dashboardStats,
  recentActivity,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — CliniScribe Docs AI" },
      { name: "description", content: "AI-assisted clinical documentation dashboard." },
    ],
  }),
  component: DashboardPage,
});

const PIE_COLORS = ["var(--color-chart-1)", "var(--color-chart-4)", "var(--color-chart-5)"];

function DashboardPage() {
  return (
    <AppShell>
      <PageHeader
        title="Dashboard"
        description="Overview of today's clinical documentation activity."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Patients" value={dashboardStats.totalPatients} icon={Users} delta="+4.2% this week" />
        <StatCard label="Today's Visits" value={dashboardStats.todaysVisits} icon={Stethoscope} tone="primary" delta="+12 vs yesterday" />
        <StatCard label="AI Notes" value={dashboardStats.aiNotes} icon={FileText} tone="primary" delta="+18 today" />
        <StatCard label="Approved" value={dashboardStats.approvedNotes} icon={CheckCircle2} tone="success" />
        <StatCard label="Pending Review" value={dashboardStats.pendingReview} icon={Clock} tone="warning" />
        <StatCard label="Completeness" value={`${dashboardStats.completeness}%`} icon={ClipboardCheck} tone="success" />
        <StatCard label="Missing Fields" value={dashboardStats.missingFields} icon={AlertTriangle} tone="warning" />
        <StatCard label="Active Doctors" value={dashboardStats.activeDoctors} icon={UserCheck} tone="muted" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Daily Documentation Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrend}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-3)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-chart-3)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Legend />
                <Area type="monotone" dataKey="notes" stroke="var(--color-chart-1)" fill="url(#g1)" name="AI Drafts" />
                <Area type="monotone" dataKey="approved" stroke="var(--color-chart-3)" fill="url(#g2)" name="Approved" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Documentation Completion</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={completionData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={2}>
                  {completionData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">AI Usage Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aiUsageTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="drafts" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} name="Drafts" />
                <Bar dataKey="regenerations" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} name="Regenerations" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="font-medium">{a.user}</p>
                  <p className="text-muted-foreground">
                    {a.action} · <Badge variant="secondary" className="text-[10px]">{a.target}</Badge>
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
