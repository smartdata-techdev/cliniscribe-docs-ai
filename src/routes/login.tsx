import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — CliniScribe Docs AI" }] }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <Activity className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">CliniScribe</span>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 -z-10 rounded-full bg-sidebar-primary/30 blur-3xl" />
          <h1 className="max-w-md text-4xl font-semibold leading-tight">
            AI-Assisted Clinical Documentation Platform
          </h1>
          <p className="mt-4 max-w-md text-sidebar-foreground/70">
            Faster, more complete clinical notes — with mandatory physician review on every AI-generated draft.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3 text-sm">
            {["HIPAA-ready", "Bilingual", "Audit-grade"].map((t) => (
              <div key={t} className="rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-3 py-2 text-center">
                {t}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-sidebar-foreground/50">
          © 2026 CliniScribe Health Systems
        </p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10">
        <Card className="w-full max-w-md p-8 shadow-xl">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-semibold">CliniScribe</span>
          </div>

          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to your clinical workspace.
          </p>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="doctor@hospital.com" defaultValue="sara@cliniscribe.ai" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" className="text-xs text-primary hover:underline">
                  Forgot password?
                </button>
              </div>
              <Input id="password" type="password" placeholder="••••••••" defaultValue="demo1234" />
            </div>
            <Button asChild className="w-full" size="lg">
              <Link to="/">Sign in</Link>
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By signing in you acknowledge that AI-generated content requires physician review before final use.
          </p>
        </Card>
      </div>
    </div>
  );
}
