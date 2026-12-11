import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AIDisclaimer } from "@/components/ai-disclaimer";

export const Route = createFileRoute("/completeness")({
  head: () => ({ meta: [{ title: "Documentation Checker — CliniScribe Docs AI" }] }),
  component: CompletenessPage,
});

type Status = "complete" | "incomplete" | "missing";
const items: { name: string; status: Status; note?: string }[] = [
  { name: "Chief Complaint", status: "complete" },
  { name: "History", status: "complete" },
  { name: "Symptoms", status: "complete" },
  { name: "Vitals", status: "incomplete", note: "Missing respiratory rate" },
  { name: "Medication", status: "complete" },
  { name: "Allergies", status: "missing", note: "Allergy field not documented" },
  { name: "Assessment", status: "complete" },
  { name: "Plan", status: "incomplete", note: "No follow-up timing" },
  { name: "Follow-up", status: "missing", note: "Schedule follow-up visit" },
];

const completed = items.filter((i) => i.status === "complete").length;
const pct = Math.round((completed / items.length) * 100);

function statusUI(s: Status) {
  if (s === "complete") return { icon: <CheckCircle2 className="h-5 w-5 text-success" />, badge: "default" as const, label: "Complete" };
  if (s === "incomplete") return { icon: <AlertTriangle className="h-5 w-5 text-warning" />, badge: "secondary" as const, label: "Incomplete" };
  return { icon: <XCircle className="h-5 w-5 text-destructive" />, badge: "destructive" as const, label: "Missing" };
}

function CompletenessPage() {
  const missingSuggestions = items.filter((i) => i.status !== "complete");

  return (
    <AppShell>
      <PageHeader
        title="Documentation Completeness"
        description="Automated check of clinical note completeness."
      />
      <AIDisclaimer className="mb-6" />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Checklist</CardTitle></CardHeader>
          <CardContent>
            <ul className="divide-y">
              {items.map((it) => {
                const ui = statusUI(it.status);
                return (
                  <li key={it.name} className="flex items-center gap-3 py-3">
                    {ui.icon}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{it.name}</p>
                      {it.note && <p className="text-xs text-muted-foreground">{it.note}</p>}
                    </div>
                    <Badge variant={ui.badge}>{ui.label}</Badge>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Completion</CardTitle></CardHeader>
            <CardContent>
              <div className="text-4xl font-semibold">{pct}%</div>
              <Progress value={pct} className="mt-3" />
              <p className="mt-2 text-xs text-muted-foreground">
                {completed} of {items.length} sections complete
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Suggestions</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              {missingSuggestions.map((m) => (
                <div key={m.name} className="rounded-lg border bg-muted/40 p-3">
                  <p className="font-medium">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
