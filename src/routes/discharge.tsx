import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AIDisclaimer } from "@/components/ai-disclaimer";
import { Sparkles, Copy, Save, Download } from "lucide-react";

export const Route = createFileRoute("/discharge")({
  head: () => ({ meta: [{ title: "Discharge Instructions — CliniScribe Docs AI" }] }),
  component: DischargePage,
});

const enText = `Discharge Instructions — Chest Pain Workup

1. Take prescribed medications as directed.
2. Avoid strenuous activity for 48 hours.
3. Return immediately if you experience: severe chest pain, shortness of breath, fainting, or sweating.
4. Follow-up with cardiology within 1 week.
5. Maintain a low-sodium, heart-healthy diet.

Reviewed and approved by: ____________________`;

const arText = `تعليمات الخروج — تقييم آلام الصدر

١. تناول الأدوية الموصوفة حسب الإرشادات.
٢. تجنب النشاط الشاق لمدة ٤٨ ساعة.
٣. عُد فورًا في حال حدوث: ألم شديد في الصدر، ضيق تنفس، إغماء، أو تعرق.
٤. متابعة مع طبيب القلب خلال أسبوع.
٥. اتبع نظامًا غذائيًا قليل الملح وصحيًا للقلب.

تمت المراجعة والموافقة من قبل: ____________________`;

function DischargePage() {
  return (
    <AppShell>
      <PageHeader
        title="Discharge Instructions"
        description="Bilingual patient discharge instructions (English / العربية)."
        actions={
          <>
            <Button variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Regenerate</Button>
            <Button><Save className="mr-2 h-4 w-4" /> Save</Button>
          </>
        }
      />
      <AIDisclaimer className="mb-6" />

      <Card>
        <CardHeader><CardTitle className="text-base">Patient: PT-1001 · Chest Pain</CardTitle></CardHeader>
        <CardContent>
          <Tabs defaultValue="en">
            <TabsList>
              <TabsTrigger value="en">English</TabsTrigger>
              <TabsTrigger value="ar">العربية</TabsTrigger>
            </TabsList>
            <TabsContent value="en" className="mt-4 space-y-3">
              <Textarea defaultValue={enText} className="min-h-[360px]" />
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm"><Copy className="mr-2 h-4 w-4" /> Copy</Button>
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
              </div>
            </TabsContent>
            <TabsContent value="ar" className="mt-4 space-y-3">
              <Textarea defaultValue={arText} className="min-h-[360px]" dir="rtl" />
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm"><Copy className="mr-2 h-4 w-4" /> Copy</Button>
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </AppShell>
  );
}
