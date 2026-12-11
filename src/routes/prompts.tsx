import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { promptTemplates } from "@/lib/mock-data";
import { Eye, Pencil, Plus } from "lucide-react";

export const Route = createFileRoute("/prompts")({
  head: () => ({ meta: [{ title: "Prompt Templates — CliniScribe Docs AI" }] }),
  component: PromptsPage,
});

const samplePrompt = `You are an expert clinical documentation assistant.
Given the patient input below, generate a structured clinical note with sections:
CHIEF COMPLAINT, HPI, ROS, EXAMINATION, ASSESSMENT, PLAN.

Rules:
- Never provide autonomous diagnosis or treatment.
- Always flag uncertainty.
- Output requires physician review and approval.

Patient Input:
{{PATIENT_INPUT}}`;

function PromptsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Prompt Templates"
        description="Admin-managed AI prompts used across CliniScribe Docs AI modules."
        actions={<Button><Plus className="mr-2 h-4 w-4" /> New Template</Button>}
      />

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prompt Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Updated By</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {promptTemplates.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell><Badge variant="outline">{p.category}</Badge></TableCell>
                  <TableCell className="font-mono text-xs">{p.version}</TableCell>
                  <TableCell>{p.updatedBy}</TableCell>
                  <TableCell className="text-muted-foreground">{p.updatedAt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Edit: {p.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <Label className="text-xs">Name</Label>
                                <Input defaultValue={p.name} />
                              </div>
                              <div>
                                <Label className="text-xs">Version</Label>
                                <Input defaultValue={p.version} />
                              </div>
                            </div>
                            <div>
                              <Label className="text-xs">Prompt Content</Label>
                              <Textarea defaultValue={samplePrompt} className="min-h-[320px] font-mono text-sm" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button>Save</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
