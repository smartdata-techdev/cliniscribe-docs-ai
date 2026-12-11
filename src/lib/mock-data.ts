export type Patient = {
  id: string;
  code: string;
  age: number;
  gender: "Male" | "Female";
  visitDate: string;
  status: "Active" | "Discharged" | "Pending Review";
  chiefComplaint: string;
};

export const patients: Patient[] = [
  { id: "1", code: "PT-1001", age: 42, gender: "Male", visitDate: "2026-06-08", status: "Active", chiefComplaint: "Chest pain" },
  { id: "2", code: "PT-1002", age: 31, gender: "Female", visitDate: "2026-06-08", status: "Pending Review", chiefComplaint: "Severe headache" },
  { id: "3", code: "PT-1003", age: 58, gender: "Male", visitDate: "2026-06-07", status: "Discharged", chiefComplaint: "Shortness of breath" },
  { id: "4", code: "PT-1004", age: 24, gender: "Female", visitDate: "2026-06-07", status: "Active", chiefComplaint: "Abdominal pain" },
  { id: "5", code: "PT-1005", age: 67, gender: "Male", visitDate: "2026-06-06", status: "Discharged", chiefComplaint: "Dizziness" },
  { id: "6", code: "PT-1006", age: 35, gender: "Female", visitDate: "2026-06-06", status: "Pending Review", chiefComplaint: "Fever and cough" },
  { id: "7", code: "PT-1007", age: 49, gender: "Male", visitDate: "2026-06-05", status: "Active", chiefComplaint: "Back pain" },
  { id: "8", code: "PT-1008", age: 28, gender: "Female", visitDate: "2026-06-05", status: "Discharged", chiefComplaint: "Allergic reaction" },
];

export const dashboardStats = {
  totalPatients: 1248,
  todaysVisits: 84,
  aiNotes: 312,
  approvedNotes: 268,
  pendingReview: 44,
  completeness: 92,
  missingFields: 18,
  activeDoctors: 27,
};

export const dailyTrend = [
  { day: "Mon", notes: 38, approved: 30 },
  { day: "Tue", notes: 52, approved: 44 },
  { day: "Wed", notes: 47, approved: 41 },
  { day: "Thu", notes: 61, approved: 55 },
  { day: "Fri", notes: 70, approved: 64 },
  { day: "Sat", notes: 44, approved: 39 },
  { day: "Sun", notes: 28, approved: 24 },
];

export const aiUsageTrend = [
  { week: "W1", drafts: 180, regenerations: 22 },
  { week: "W2", drafts: 220, regenerations: 31 },
  { week: "W3", drafts: 260, regenerations: 28 },
  { week: "W4", drafts: 312, regenerations: 35 },
];

export const completionData = [
  { name: "Complete", value: 72 },
  { name: "Partial", value: 20 },
  { name: "Missing", value: 8 },
];

export const missingFieldsDist = [
  { field: "Vitals", count: 12 },
  { field: "Allergies", count: 9 },
  { field: "Follow-up", count: 7 },
  { field: "Plan", count: 5 },
  { field: "Medication", count: 3 },
];

export const recentActivity = [
  { user: "Dr. Sara Khan", action: "Approved AI note", target: "PT-1002", time: "2m ago" },
  { user: "Dr. James Lee", action: "Generated discharge", target: "PT-1003", time: "14m ago" },
  { user: "Dr. Aisha Noor", action: "Edited clinical note", target: "PT-1004", time: "32m ago" },
  { user: "Dr. Omar Salem", action: "Created visit", target: "PT-1007", time: "1h ago" },
];

export const auditLogs = [
  { id: "a1", user: "Dr. Sara Khan", role: "Doctor", action: "APPROVE_NOTE", module: "AI Notes", timestamp: "2026-06-09 09:14", status: "Success" },
  { id: "a2", user: "admin@cliniscribe.ai", role: "Admin", action: "UPDATE_PROMPT", module: "Prompts", timestamp: "2026-06-09 08:51", status: "Success" },
  { id: "a3", user: "Dr. James Lee", role: "Doctor", action: "GENERATE_DRAFT", module: "AI Notes", timestamp: "2026-06-09 08:30", status: "Success" },
  { id: "a4", user: "reception01", role: "Reception", action: "CREATE_PATIENT", module: "Patients", timestamp: "2026-06-09 08:12", status: "Success" },
  { id: "a5", user: "Dr. Aisha Noor", role: "Doctor", action: "EDIT_NOTE", module: "AI Notes", timestamp: "2026-06-09 07:55", status: "Success" },
  { id: "a6", user: "manager@cliniscribe.ai", role: "Manager", action: "EXPORT_ANALYTICS", module: "Analytics", timestamp: "2026-06-08 18:20", status: "Success" },
  { id: "a7", user: "Dr. Omar Salem", role: "Doctor", action: "LOGIN_FAILED", module: "Auth", timestamp: "2026-06-08 17:02", status: "Failed" },
];

export const promptTemplates = [
  { id: "p1", name: "Clinical Note - General OPD", category: "Clinical", version: "v3.2", updatedBy: "admin", updatedAt: "2026-06-01" },
  { id: "p2", name: "Discharge Instructions - EN", category: "Discharge", version: "v2.1", updatedBy: "admin", updatedAt: "2026-05-28" },
  { id: "p3", name: "Discharge Instructions - AR", category: "Discharge", version: "v2.0", updatedBy: "admin", updatedAt: "2026-05-28" },
  { id: "p4", name: "Completeness Checker", category: "Quality", version: "v1.4", updatedBy: "admin", updatedAt: "2026-05-15" },
];

export const users = [
  { id: "u1", name: "Dr. Sara Khan", email: "sara@cliniscribe.ai", role: "Doctor", status: "Active", lastLogin: "2026-06-09 09:10" },
  { id: "u2", name: "Dr. James Lee", email: "james@cliniscribe.ai", role: "Doctor", status: "Active", lastLogin: "2026-06-09 08:25" },
  { id: "u3", name: "Aisha Noor", email: "aisha@cliniscribe.ai", role: "Admin", status: "Active", lastLogin: "2026-06-08 21:14" },
  { id: "u4", name: "Omar Salem", email: "omar@cliniscribe.ai", role: "Manager", status: "Active", lastLogin: "2026-06-08 18:42" },
  { id: "u5", name: "Reception Desk", email: "reception@cliniscribe.ai", role: "Reception", status: "Disabled", lastLogin: "2026-06-01 10:00" },
];

export const sampleClinicalNote = `CHIEF COMPLAINT:
Patient presents with intermittent chest pain for 2 days.

HISTORY OF PRESENT ILLNESS:
42-year-old male with substernal chest discomfort, non-radiating, lasting 5-10 minutes, occurring 3-4 times daily. Aggravated by exertion, relieved by rest. No associated diaphoresis or nausea reported.

REVIEW OF SYSTEMS:
Negative for fever, cough, palpitations, syncope, or lower extremity edema.

EXAMINATION:
Vitals: BP 138/86, HR 82, RR 16, SpO2 98% RA, T 36.8C.
General: Alert, oriented, no acute distress.
Cardiovascular: Regular rate and rhythm, no murmurs.
Respiratory: Clear bilaterally.

ASSESSMENT:
Atypical chest pain. Differential includes musculoskeletal etiology, GERD, and stable angina pending further workup.

PLAN:
- ECG and troponin panel
- Chest X-ray
- Consider stress testing if cardiac workup negative
- Trial of PPI
- Follow-up in 1 week or sooner if symptoms worsen

[AI-generated draft — requires physician review, edit, and approval before final use.]`;
