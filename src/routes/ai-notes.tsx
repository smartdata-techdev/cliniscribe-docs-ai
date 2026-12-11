import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AIDisclaimer } from "@/components/ai-disclaimer";
import { Sparkles, Copy, Save, CheckCircle2, RotateCcw, Pencil, Loader2 } from "lucide-react";
import { useState } from "react";
import { sampleClinicalNote } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/ai-notes")({
  head: () => ({ meta: [{ title: "AI Clinical Notes — CliniScribe Docs AI" }] }),
  component: AINotesPage,
});

function AINotesPage() {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      setNote(sampleClinicalNote);
      setLoading(false);
      toast.success("AI draft generated. Please review before approval.");
    }, 900);
  };

  return (
    <AppShell>
      <PageHeader
        title="AI Clinical Notes"
        description="Generate clinical documentation drafts. Physician review required."
      />

      <AIDisclaimer className="mb-6" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Patient Input</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Field label="Chief Complaint" defaultValue="Intermittent chest pain, 2 days" />
            <FieldArea label="History of Present Illness" defaultValue="42y male, substernal pressure, non-radiating, exertional." />
            <FieldArea label="Symptoms" defaultValue="Chest pressure, no diaphoresis, no syncope." />
            <FieldArea label="Examination" defaultValue="HEENT/CV/Resp/Abd unremarkable." />
            <FieldArea label="Assessment Notes" defaultValue="Atypical chest pain — workup needed." />
            <Field label="Current Medication" defaultValue="Amlodipine 5 mg, Atorvastatin 20 mg" />
            <Field label="Allergies" defaultValue="NKDA" />
            <FieldArea label="Doctor Notes" defaultValue="Order ECG, troponins, CXR." />

            <Button className="w-full" size="lg" onClick={generate} disabled={loading}>
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating…</>
                       : <><Sparkles className="mr-2 h-4 w-4" /> Generate AI Draft</>}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Generated Clinical Note</CardTitle>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" onClick={() => navigator.clipboard.writeText(note)} disabled={!note}>
                <Copy className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" disabled={!note}><Pencil className="h-4 w-4" /></Button>
              <Button size="sm" variant="ghost" onClick={generate} disabled={!note || loading}>
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="AI-generated note will appear here. You can edit before approval."
              className="min-h-[440px] font-mono text-sm"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="outline" disabled={!note}><Save className="mr-2 h-4 w-4" /> Save Draft</Button>
              <Button disabled={!note} onClick={() => toast.success("Note approved")}>
                <CheckCircle2 className="mr-2 h-4 w-4" /> Approve
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Input defaultValue={defaultValue} />
    </div>
  );
}
function FieldArea({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Textarea defaultValue={defaultValue} className="min-h-[64px]" />
    </div>
  );
}
