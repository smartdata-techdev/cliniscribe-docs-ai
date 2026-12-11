import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { patients } from "@/lib/mock-data";
import { Sparkles, ClipboardCheck, Languages, Save, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/visits")({
  head: () => ({ meta: [{ title: "Visits — CliniScribe Docs AI" }] }),
  component: VisitsPage,
});

function VisitsPage() {
  return (
    <AppShell>
      <PageHeader title="Visits" description="Today's encounters and ongoing patient visits." />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          {patients.slice(0, 6).map((p) => (
            <Card key={p.id} className="cursor-pointer transition-all hover:border-primary/40 hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{p.code}</p>
                  <Badge variant="outline">{p.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.age}y · {p.gender}</p>
                <p className="mt-2 truncate text-sm">{p.chiefComplaint}</p>
                <p className="mt-1 text-xs text-muted-foreground">Visit: {p.visitDate}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Visit Details — PT-1001</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">42y · Male · Visit 2026-06-08</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" asChild>
                <Link to="/ai-notes"><Sparkles className="mr-1 h-4 w-4" /> Generate AI Note</Link>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <Link to="/completeness"><ClipboardCheck className="mr-1 h-4 w-4" /> Check Completeness</Link>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <Link to="/discharge"><Languages className="mr-1 h-4 w-4" /> Discharge</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 text-sm">
            <Section title="Patient Summary">
              Adult male presenting with intermittent substernal chest pain over the past 48 hours.
            </Section>
            <Section title="Medical History">
              Hypertension (controlled). No prior cardiac events. Father with CAD at age 60.
            </Section>
            <Section title="Symptoms">
              Substernal pressure, non-radiating. Aggravated by exertion, relieved by rest. No diaphoresis.
            </Section>
            <Section title="Vitals">
              BP 138/86 · HR 82 · RR 16 · SpO₂ 98% · Temp 36.8°C
            </Section>
            <Section title="Current Medication">
              Amlodipine 5 mg daily · Atorvastatin 20 mg nightly
            </Section>
            <Section title="Clinical Timeline">
              <ul className="space-y-2">
                {[
                  { t: "09:14", e: "Note approved by Dr. Sara Khan", icon: <CheckCircle2 className="h-3.5 w-3.5 text-success" /> },
                  { t: "09:02", e: "AI draft generated", icon: <Sparkles className="h-3.5 w-3.5 text-primary" /> },
                  { t: "08:45", e: "Vitals recorded", icon: <Save className="h-3.5 w-3.5 text-muted-foreground" /> },
                ].map((x, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {x.icon}<span className="text-muted-foreground">{x.t}</span> · {x.e}
                  </li>
                ))}
              </ul>
            </Section>

            <div className="flex flex-wrap gap-2 border-t pt-4">
              <Button size="sm" variant="outline"><Save className="mr-1 h-4 w-4" /> Save Draft</Button>
              <Button size="sm"><CheckCircle2 className="mr-1 h-4 w-4" /> Approve</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <div className="text-foreground/90">{children}</div>
    </div>
  );
}
