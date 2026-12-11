import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, Eye, Pencil, Sparkles, Search } from "lucide-react";
import { patients } from "@/lib/mock-data";
import { useState } from "react";

export const Route = createFileRoute("/patients")({
  head: () => ({ meta: [{ title: "Patients — CliniScribe Docs AI" }] }),
  component: PatientsPage,
});

function statusVariant(s: string) {
  if (s === "Active") return "default";
  if (s === "Discharged") return "secondary";
  return "outline";
}

function PatientsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = patients.filter((p) => {
    const matchesQ = !q || p.code.toLowerCase().includes(q.toLowerCase()) || p.chiefComplaint.toLowerCase().includes(q.toLowerCase());
    const matchesS = status === "all" || p.status === status;
    return matchesQ && matchesS;
  });

  return (
    <AppShell>
      <PageHeader
        title="Patients"
        description="Manage patient records and clinical encounters."
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Patient
          </Button>
        }
      />

      <Card>
        <CardContent className="p-4">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by code or complaint…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Pending Review">Pending Review</SelectItem>
                <SelectItem value="Discharged">Discharged</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Code</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Chief Complaint</TableHead>
                  <TableHead>Visit Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.code}</TableCell>
                    <TableCell>{p.age}</TableCell>
                    <TableCell>{p.gender}</TableCell>
                    <TableCell className="max-w-[240px] truncate">{p.chiefComplaint}</TableCell>
                    <TableCell>{p.visitDate}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(p.status) as never}>{p.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" title="View"><Eye className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" title="Edit"><Pencil className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" title="Generate AI Note"><Sparkles className="h-4 w-4 text-primary" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing {filtered.length} of {patients.length} patients</span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
